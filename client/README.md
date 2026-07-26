# 🚀 PagePulse
PagePulse is a full-stack website auditing tool that analyzes any URL and generates a detailed website health report.
It evaluates website performance, SEO structure, accessibility issues, and content information through a simple and clean dashboard.

---

# 🌐 Live Demo

Frontend:
ADD_YOUR_VERCEL_LINK
Backend API:
ADD_YOUR_RENDER_LINK

---

# ✨ Features

## Website Analysis

PagePulse analyzes any webpage and provides:
- HTTP status checking
- Response time calculation
- Page title extraction
- Meta description detection
- H1 heading count
- Images missing ALT attributes
- Approximate word count

## Error Handling

The application handles:
- Invalid URLs
- Website timeout
- Network failures
- Non HTML responses
with meaningful error messages without crashing.

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- CSS

## Backend

- Node.js
- Express
- Axios
- Cheerio

## Testing

- Jest
- Nock

---

# 🏗 System Architecture

User

|
v

React Frontend

|
v

Express API

|
v

Audit Controller

|
v

Audit Service

|
v

Website HTML

|
v

Cheerio Parser

|
v

JSON Report

---

# 📂 Project Structure

PAGEPULSE

│
├── client
│ │
│ ├── src
│ │ │
│ │ ├── components
│ │ │ ├── AuditCard.jsx
│ │ │ ├── Footer.jsx
│ │ │ ├── Header.jsx
│ │ │ ├── Loader.jsx
│ │ │ ├── RecommendationCard.jsx
│ │ │ ├── ScoreCards.jsx
│ │ │ └── UrlForm.jsx
│ │ │
│ │ ├── services
│ │ │ └── api.js
│ │ │
│ │ ├── styles
│ │ │ ├── global.css
│ │ │ ├── layout.css
│ │ │ ├── components.css
│ │ │ └── cards.css
│ │ │
│ │ ├── App.jsx
│ │ └── main.jsx
│
│
├── server
│ │
│ ├── controllers
│ │ └── auditController.js
│ │
│ ├── routes
│ │ └── auditRoutes.js
│ │
│ ├── services
│ │ └── auditService.js
│ │
│ ├── tests
│ │ └── auditService.test.js
│ │
│ └── server.js
│
│
├── README.md
└── .gitignore

---

# ⚙️ Setup Instructions

## Clone Repository

```
git clone YOUR_GITHUB_URL

cd PAGEPULSE
```

---

# Backend Setup

Go to server folder:

```
cd server
```

Install dependencies:

```
npm install
```

Start backend:

```
node server.js
```

Backend runs on:

```
http://localhost:5000
```

---

# Frontend Setup

Open another terminal:

```
cd client
```

Install dependencies:

```
npm install
```

Run:

```
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```
---

# 🔌 API Documentation

## Endpoint

```
POST /api/audit
```

## Request

```json
{
"url":"https://example.com"
}
```

## Response

```json
{
"success":true,
"data":{
"status":200,
"responseTime":"300 ms",
"title":"Example Domain",
"metaDescription":"Example description",
"h1Count":1,
"missingAltImages":0,
"wordCount":100
}
}
```
---

# 🧠 Design Decisions

## 1. Separate Service Layer

### Decision:

The website analysis logic is written separately inside:

```
services/auditService.js
```

### Reason:

This keeps controllers clean and makes the code easier to maintain and test.

---

## 2. Timeout Handling

### Decision:

Axios requests use timeout protection.

### Reason:

Some websites respond slowly or become unavailable.

Timeout handling prevents requests from running forever and improves reliability.

---

## 3. Cheerio HTML Parsing

### Decision:

Cheerio is used for extracting webpage information.

### Reason:

Cheerio provides lightweight and fast HTML parsing which is suitable for server-side webpage analysis.

---

# 🧪 Testing

Run tests:

```
npm test
```

Implemented tests:
✅ Successful HTML page analysis
✅ Invalid URL error handling
✅ Non HTML response handling

---

# 🎥 Loom Demo

The Loom demonstration covers:

- Running PagePulse
- Performing website analysis
- Explaining backend flow
- Showing audit service implementation
- Explaining future improvements

---

# 🚀 Future Improvements

If given more time, I would add:

- Lighthouse API integration
- User authentication
- Database storage for audit history
- PDF report generation
- Website monitoring

---

# Built For

Built for Digital Heroes Training Task