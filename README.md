# PagePulse

PagePulse is a full-stack website auditing tool. You give it a URL, and it fetches the page, parses the HTML, and returns a structured audit report — title, meta description, H1 count, missing image alt attributes, word count, response time, and an overall health score out of 100.

Built for the Digital Heroes Training Task.

**Live site:** https://pagepulse-web.onrender.com

---

## How to Run It Locally

### Backend
cd server
npm install
node server.js

### Frontend
cd client
npm install
npm run dev

The frontend expects the backend to be running and reachable at the URL configured in `client/src/services/api.js` (`baseURL`). Locally this points to `http://localhost:5000/api`; in production it points to the deployed Render backend URL.

---

## API Contract

**POST** `/api/audit`

**Request body:**
{ "url": "https://example.com" }

**Success response (200):**
{
  "url": "https://example.com",
  "status": 200,
  "responseTime": "184 ms",
  "title": "Example Domain",
  "metaDescription": "Not Found",
  "h1Count": 1,
  "missingAltImages": 0,
  "wordCount": 42,
  "score": 90
}

**Error responses:**

| Condition | Message |
|---|---|
| Malformed URL (not http/https) | Invalid URL format |
| Request takes longer than 5s | Request timeout |
| Site unreachable / DNS failure | Unable to fetch website |
| Response isn't HTML | URL does not contain HTML content |

---

## Design Decisions

### 1. Separate service layer (services/auditService.js)
All the actual audit logic — URL validation, fetching, parsing, scoring — lives in one function outside the route handler. This keeps the Express route thin and means the core logic can be unit tested directly with Jest, without spinning up a server.

### 2. Axios timeout + custom User-Agent
The fetch call uses a 5-second timeout so a slow or hanging site can't stall the request indefinitely. A custom User-Agent header is set because some servers block or serve different content to requests without a recognizable user agent.

### 3. Cheerio for HTML parsing
Cheerio parses the fetched HTML using a jQuery-like API, making it easy to select title, meta, h1, and img tags without the overhead of a full browser like Puppeteer.

### 4. Content-type check before parsing
Before parsing, the response's content-type header is checked to confirm it's HTML. This catches cases where a user submits a direct image/file link.

---

## Testing

Tests are in server/tests/auditService.test.js, run with:
cd server
npm test

Covers:
- Happy path — valid HTML page returns correct title, H1 count, meta description, missing alt count, and score
- Invalid URL — non-URL input rejected before any network call
- Non-HTML response — a non-HTML resource rejected based on content-type header

## What I'd Improve With More Time

If I had another day, I'd add caching so repeated audits of the same URL don't refetch every time, and I'd handle HTTP redirects more explicitly.