# FINORA – Backend API

## Project Overview
FINORA is a stock market dashboard application. This repository contains the backend API developed using Node.js and Express.js.

The API handles stock data retrieval and watchlist operations and communicates with the frontend using JSON.

## Technologies Used
- Node.js
- Express.js
- CORS
- JavaScript
- REST API
- JSON

## Installation

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

The API runs at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks API status |
| GET | `/api/stocks` | Retrieves stock data |
| GET | `/api/stocks/:id` | Retrieves a stock by ID |
| GET | `/api/watchlist` | Retrieves watchlist |
| POST | `/api/watchlist` | Adds a stock to watchlist |
| DELETE | `/api/watchlist/:id` | Removes a stock from watchlist |

## Features
- RESTful API endpoints
- JSON request and response handling
- Basic input validation
- HTTP status codes and error handling
- Frontend and backend integration
- Watchlist management

## Note
Watchlist data is currently stored in memory and resets when the server restarts.

## Author
Srija Basu
