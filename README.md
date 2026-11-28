# LeetMetric – LeetCode Statistics Tracker

A web-based dashboard that allows users to track and visualize their LeetCode problem-solving statistics by entering their LeetCode username.

## Features

- Search LeetCode users by username.
- Display Easy, Medium and Hard problems solved.
- Visualize problem-solving progress using circular progress indicators.
- Display overall and difficulty-wise submission statistics.
- Dynamic dashboard using JavaScript.
- Username validation and error handling.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- GraphQL API

## Installation and Setup

1. Clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` using Live Server or a local development server.

## CORS Configuration (Important)

This project currently uses the public CORS Anywhere proxy to send requests to the LeetCode GraphQL API.

To enable API requests:

1. Visit: https://cors-anywhere.herokuapp.com/corsdemo
2. Click on **Request temporary access to the demo server**.
3. Return to the LeetMetric website.
4. Enter a valid LeetCode username and click Search.

**Note:** Temporary access is required because the public CORS Anywhere demo restricts requests until the user opts in. Access is temporary and may be rate-limited. This is a development/demo setup, not a production-ready solution.

## How It Works

1. User enters a LeetCode username.
2. JavaScript validates the username.
3. Fetch API sends a GraphQL POST request through the CORS proxy.
4. The response is processed using JavaScript.
5. User statistics are dynamically displayed on the dashboard.

## Author

Krishna Gupta
