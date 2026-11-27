document.addEventListener("DOMContentLoaded",function(){

    const searchbutton=document.getElementById("searchbutton");
    const usernameinput=document.getElementById("userinput");
    const statscontainer=document.querySelector(".statscontainer");
    const easyprogresscircle=document.querySelector(".easy");
    const mediumprogresscircle=document.querySelector(".medium");
    const hardprogresscircle=document.querySelector(".hard");
    const easylabel=document.getElementById("easylabel");
    const mediumlabel=document.getElementById("mediumlabel");
    const hardlabel=document.getElementById("hardlabel");
    const cardstatscontainer=document.querySelector(".statscard");
    


    function validateusername(username){

        if (username.trim()===""){
            alert("Username should not be empty");
                return false;
            
        }

        const regex = /^[a-zA-Z0-9_-]{1,30}$/;
        const ismatching=regex.test(username);

        if (!ismatching){
            alert("Invalid Username");
        }

        return ismatching;
    }




    async function fetchuserdetails(username) {

        try{
            searchbutton.textContent = "Searching...";
            searchbutton.disabled = true;
            //statsContainer.classList.add("hidden");

            // const response = await fetch(url);
            const proxyUrl = 'https://cors-anywhere.herokuapp.com/' 
            const targetUrl = 'https://leetcode.com/graphql/';
            
            const myHeaders = new Headers();
            myHeaders.append("content-type", "application/json");

            const graphql = JSON.stringify({
                query: "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
                variables: { "username": `${username}` }
            })
            const requestOptions = {
                method: "POST",
                headers: myHeaders,
                body: graphql,
            };

            const response = await fetch(proxyUrl+targetUrl, requestOptions);
            if(!response.ok) {
                throw new Error("Unable to fetch the User details");
            }
            const parsedData = await response.json();
            console.log("Logging data: ", parsedData) ;

            displayuserdata(parsedData)         //displaying user data
        }
        catch(error) {
            statscontainer.innerHTML = `<p>${error.message}</p>`
        }
        finally {
            searchbutton.textContent = "Search";
            searchbutton.disabled = false;
        }
    }





    function updateprogress(solved,total,label,circle){
        const progressdegree=(solved/total)*100;
        circle.style.setProperty("--progress-degree", `${progressdegree}%` );
        label.textContent=`${solved}/${total}`;
    }  





    function displayuserdata(parsedData){
        const totalques=parsedData.data.allQuestionsCount[0].count;
        const totaleasyques=parsedData.data.allQuestionsCount[1].count;
        const totalmediumques=parsedData.data.allQuestionsCount[2].count;
        const totalhardques=parsedData.data.allQuestionsCount[3].count;

        const solvedtotalques=parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
        const solvedtotaleasyques=parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;
        const solvedtotalmediumques=parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;
        const solvedtotalhardques=parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;


        updateprogress(solvedtotaleasyques,totaleasyques,easylabel,easyprogresscircle);
        updateprogress(solvedtotalmediumques,totalmediumques,mediumlabel,mediumprogresscircle);
        updateprogress(solvedtotalhardques,totalhardques,hardlabel,hardprogresscircle);

    
    


        const cardsData = [
            {label: "Overall Submissions", value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[0].submissions },
            {label: "Overall Easy Submissions", value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[1].submissions },
            {label: "Overall Medium Submissions", value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[2].submissions },
            {label: "Overall Hard Submissions", value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[3].submissions },
        ];

        console.log("card ka data: " , cardsData);

        cardstatscontainer.innerHTML = cardsData.map(
            data => 
                    `<div class="card">
                    <h4>${data.label}</h4>
                    <p>${data.value}</p>
                    </div>`
        ).join("")

    }




    searchbutton.addEventListener("click",function(){
        const username=usernameinput.value;
        console.log("logged username:",username);

        if(validateusername(username)){
            fetchuserdetails(username);
        }
        
        
    })
})