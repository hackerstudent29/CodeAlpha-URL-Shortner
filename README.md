# CodeAlpha - URL Shortener API

A simple RESTful URL Shortener service built using Node.js, Express.js, and MongoDB.

## Features
- Shorten long URLs into unique 6-character short codes
- Redirect short URLs to the original destination URL
- MongoDB integration for persistent link storage

## Tech Stack
- **Node.js**
- **Express.js**
- **MongoDB Atlas & Mongoose**

## Environment Variables
Create a `.env` file in the root directory and add the following:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
BASE_URL=http://localhost:5000
```

## How to Run Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### 1. Shorten URL
- **Endpoint**: `POST /shorten`
- **Body**:
  ```json
  {
    "originalUrl": "https://www.google.com"
  }
  ```
- **Response** (`201 Created`):
  ```json
  {
    "originalUrl": "https://www.google.com",
    "shortCode": "aZ3kD9",
    "shortUrl": "http://localhost:5000/aZ3kD9"
  }
  ```

### 2. Redirect Short URL
- **Endpoint**: `GET /:shortCode`
- **Description**: Redirects browser to original URL.
