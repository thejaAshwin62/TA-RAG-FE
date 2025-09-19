# History Tracking API Documentation

This Node.js application provides a complete history tracking system for RAG (Retrieval-Augmented Generation) queries with a full MVC architecture.

## Features

- 📝 **Automatic Query Tracking**: All queries to the RAG endpoint are automatically saved to MongoDB
- 📊 **Search Statistics**: Get insights about query patterns and performance
- 🔍 **Advanced Filtering**: Filter history entries by status, date, and search text
- 📱 **Pagination**: Efficient data retrieval with pagination support
- 🎯 **RESTful API**: Complete CRUD operations following REST principles
- ⚡ **Modern ES6+**: Built with async/await arrow functions and ES6 modules

## API Endpoints

### RAG Query Endpoints

#### POST `/api/rag/query`

Proxy endpoint to your Python RAG API with automatic history tracking.

**Request Body:**

```json
{
  "query": "What is machine learning?",
  "category_filter": ["AI", "Technology"],
  "max_results": 5
}
```

**Response:**

```json
{
  "success": true,
  "response": "Machine learning is...",
  "context_sources": ["source1.pdf", "source2.txt"],
  "categories_found": ["AI", "Technology"],
  "status": "success"
}
```

#### GET `/api/rag/health`

Check if the RAG API is available.

### History Management Endpoints

#### POST `/api/history`

Create a new history entry manually.

**Request Body:**

```json
{
  "query": "What is AI?",
  "categoryFilter": ["AI"],
  "maxResults": 5,
  "response": "AI is...",
  "contextSources": ["doc1.pdf"],
  "categoriesFound": ["AI"],
  "status": "success",
  "responseTime": 1250
}
```

#### GET `/api/history`

Get all history entries with pagination and filtering.

**Query Parameters:**

- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `status` (string): Filter by status (success/error/pending)
- `query` (string): Search in query text
- `sortBy` (string): Sort field (default: createdAt)
- `sortOrder` (string): Sort order (asc/desc, default: desc)

**Example:**

```
GET /api/history?page=1&limit=10&status=success&sortBy=createdAt&sortOrder=desc
```

**Response:**

```json
{
  "success": true,
  "message": "History entries retrieved successfully",
  "data": {
    "histories": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 50,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

#### GET `/api/history/:id`

Get a specific history entry by ID.

#### PUT `/api/history/:id`

Update a history entry by ID.

**Request Body:**

```json
{
  "status": "success",
  "response": "Updated response..."
}
```

#### DELETE `/api/history/:id`

Delete a specific history entry.

#### GET `/api/history/stats`

Get search statistics and analytics.

**Response:**

```json
{
  "success": true,
  "data": {
    "totalQueries": 150,
    "successfulQueries": 140,
    "failedQueries": 10,
    "avgResponseTime": 1250.5,
    "topQueries": [
      { "_id": "What is AI?", "count": 5 },
      { "_id": "Machine learning basics", "count": 3 }
    ]
  }
}
```

#### DELETE `/api/history`

Clear all history entries (with optional date filter).

**Request Body (optional):**

```json
{
  "beforeDate": "2024-01-01T00:00:00.000Z"
}
```

## Environment Variables

Create a `.env` file in your project root:

```env
# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/your-database-name

# RAG API Configuration
RAG_API_URL=http://localhost:8000

# Server Configuration
PORT=5000
```

## Getting Started

1. **Install Dependencies:**

   ```bash
   npm install
   ```

2. **Set Up Environment Variables:**
   Create a `.env` file with your MongoDB URI and RAG API URL.

3. **Start Your Python RAG API:**
   Make sure your Python FastAPI RAG service is running on the specified port.

4. **Start the Node.js Server:**
   ```bash
   npm run dev
   ```

## Usage Examples

### Track a Query Automatically

Instead of calling your Python RAG API directly, use the Node.js proxy:

```javascript
// Before (direct to Python API)
const response = await fetch("http://localhost:8000/query", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    query: "What is machine learning?",
    category_filter: ["AI"],
    max_results: 5,
  }),
});

// After (through Node.js proxy with automatic tracking)
const response = await fetch("http://localhost:5000/api/rag/query", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    query: "What is machine learning?",
    category_filter: ["AI"],
    max_results: 5,
  }),
});
```

### Get Query History

```javascript
const response = await fetch(
  "http://localhost:5000/api/history?page=1&limit=10"
);
const data = await response.json();
console.log(data.data.histories);
```

### Get Search Statistics

```javascript
const response = await fetch("http://localhost:5000/api/history/stats");
const stats = await response.json();
console.log("Total queries:", stats.data.totalQueries);
console.log(
  "Success rate:",
  ((stats.data.successfulQueries / stats.data.totalQueries) * 100).toFixed(2) +
    "%"
);
```

## Database Schema

The history entries are stored with the following schema:

```javascript
{
  query: String,              // The user's query
  categoryFilter: [String],   // Category filters applied
  maxResults: Number,         // Maximum results requested
  response: String,           // RAG response
  contextSources: [String],   // Source documents used
  categoriesFound: [String],  // Categories found in response
  status: String,             // success/error/pending
  ipAddress: String,          // User's IP address
  userAgent: String,          // User's browser/client info
  responseTime: Number,       // Response time in milliseconds
  createdAt: Date,            // Auto-generated
  updatedAt: Date             // Auto-generated
}
```

## Architecture

This application follows the MVC (Model-View-Controller) pattern:

- **Models** (`models/HistoryModel.js`): MongoDB schema definition
- **Services** (`services/HistoryService.js`): Business logic and database operations
- **Controllers** (`controllers/HistoryController.js`): Request/response handling
- **Routes** (`routes/`): API endpoint definitions
- **Middleware** (`middleware/trackingMiddleware.js`): Automatic query tracking

All functions use modern ES6+ features:

- ✅ Arrow functions
- ✅ Async/await
- ✅ ES6 modules (import/export)
- ✅ Template literals
- ✅ Destructuring
- ✅ No class constructors (functional approach)

## Error Handling

The API includes comprehensive error handling:

- Input validation
- Database connection errors
- RAG API connectivity issues
- Timeout handling
- Proper HTTP status codes

## Performance Features

- Database indexing for faster queries
- Pagination to handle large datasets
- Text search indexing for query searching
- Efficient aggregation for statistics
- Connection pooling with mongoose
