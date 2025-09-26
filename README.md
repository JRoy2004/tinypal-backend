# Kids Learning API

A Node.js/Express API for managing educational content about healthy eating habits for children. Built with Prisma ORM and PostgreSQL (Neon DB).

## Features

- **Lesson Management**: CRUD operations for educational lessons
- **Slide Management**: Support for different slide types (`didyouknow`, `flashcard`)
- **Flexible Content**: JSON payload system for different content types
- **Asset Management**: Support for images and media files
- **Data Validation**: Comprehensive input validation using Joi
- **Error Handling**: Proper error responses and logging
- **Pagination**: Built-in pagination for large datasets

## Data Model

```
Lesson (1:n) Slide (1:n) Asset
```

### Slide Types

#### 1. "Did You Know" Slides

```json
{
  "fact": "Educational fact content",
  "source": "Academic source reference",
  "categories": ["category1", "category2"],
  "icon": "💡",
  "relatedFacts": ["fact1", "fact2"]
}
```

#### 2. "Flashcard" Slides

```json
{
  "question": "Question text",
  "examples": ["example1", "example2", "example3"],
  "category": "Category name",
  "difficulty": "easy|medium|hard",
  "tips": ["tip1", "tip2"]
}
```

## Installation

1. **Clone and install dependencies:**

```bash
npm install
```

2. **Set up environment variables:**

```bash
cp .env.example .env
# Edit .env with your Neon DB connection string
```

3. **Set up database:**

```bash
npm run generate
npm run migrate
npm run seed
```

4. **Start the server:**

```bash
npm run dev  # Development
npm start    # Production
```

## API Endpoints

### Lessons

- `GET /api/lessons` - Get all lessons (with pagination)
- `GET /api/lessons/:id` - Get lesson by ID (with slides)
- `POST /api/lessons` - Create new lesson
- `PUT /api/lessons/:id` - Update lesson
- `DELETE /api/lessons/:id` - Delete lesson

### Slides

- `GET /api/slides` - Get all slides (with filtering and pagination)
- `GET /api/slides/:id` - Get slide by ID
- `GET /api/slides/lesson/:lessonId` - Get slides by lesson ID
- `POST /api/slides` - Create new slide
- `PUT /api/slides/:id` - Update slide
- `DELETE /api/slides/:id` - Delete slide

### Query Parameters

**Pagination:**

- `page` (default: 1)
- `limit` (default: 10, max: 100)

**Filtering:**

- `type` - Filter slides by type (`didyouknow` or `flashcard`)

## Example Usage

### Creating a Lesson

```bash
curl -X POST http://localhost:3000/api/lessons \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Healthy Eating Basics",
    "description": "Learn the fundamentals of healthy eating",
    "coverImage": "https://example.com/cover.jpg"
  }'
```

### Creating a "Did You Know" Slide

```bash
curl -X POST http://localhost:3000/api/slides \
  -H "Content-Type: application/json" \
  -d '{
    "lessonId": "lesson-uuid-here",
    "type": "didyouknow",
    "order": 1,
    "payload": {
      "fact": "Children eat 25% more vegetables when they help prepare meals",
      "source": "Child Nutrition Journal",
      "categories": ["meal preparation", "vegetable consumption"]
    }
  }'
```

### Creating a Flashcard Slide

```bash
curl -X POST http://localhost:3000/api/slides \
  -H "Content-Type: application/json" \
  -d '{
    "lessonId": "lesson-uuid-here",
    "type": "flashcard",
    "order": 2,
    "payload": {
      "question": "What are healthy snack options?",
      "examples": ["Fresh fruits", "Yogurt with berries", "Whole grain crackers"],
      "category": "Healthy Snacking",
      "difficulty": "easy"
    }
  }'
```

## Error Handling

The API returns consistent error responses:

```json
{
  "error": "Error type",
  "details": "Detailed error message"
}
```

Common HTTP status codes:

- `200` - Success
- `201` - Created
- `204` - No Content (for DELETE)
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Database Schema

Run migrations to set up the database schema:

```bash
npx prisma migrate dev --name init
```

The schema includes:

- UUID primary keys
- Cascade deletes for data integrity
- JSON payload fields for flexible content
- Timestamps for audit trails

## Development

**Database commands:**

```bash
npm run migrate    # Run migrations
npm run generate   # Generate Prisma client
npm run seed       # Seed with sample data
```

**View database:**

```bash
npx prisma studio
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a production-ready PostgreSQL database
3. Set appropriate security headers
4. Configure proper logging
5. Set up monitoring and health checks

## Health Check

Check API status:

```bash
curl http://localhost:3000/health
```

Returns:

```json
{
  "status": "OK",
  "timestamp": "2024-01-20T10:30:00.000Z",
  "environment": "development"
}
```
