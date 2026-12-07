# Todo API

A simple RESTful Todo API that allows users to create, retrieve, update, and delete tasks.

## Base URL

```http
http://localhost:3000/api/todo
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/todo` | Create a new task |
| GET | `/api/todo` | Retrieve all tasks |
| GET | `/api/todo/:id` | Retrieve a task by ID |
| POST | `/api/todo/:id` | Update an existing task |
| DELETE | `/api/todo/:id` | Delete a task |

---

## 1. Create a New Task

Creates a new todo task.

**Endpoint:**

```http
POST /api/todo
```

**Headers:**

```http
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Buy some clothings",
  "description": "This is important",
  "priority": "low",
  "dueDate": "2026-12-20"
}
```

## 2. Get All Tasks

Retrieves all available todo tasks.

**Endpoint:**

```http
GET /api/todo
```

## 3. Get Task by ID

Retrieves a specific todo task using its unique ID.

**Endpoint:**

```http
GET /api/todo/:id
```

**Example:**

```http
GET /api/todo/6b159cd673bc42637e805414
```

## 4. Update a Task

Updates an existing todo task using its unique ID.

**Endpoint:**

```http
POST /api/todo/:id
```

**Example:**

```http
POST /api/todo/5b159ba1dadac72eedbf56e2
```

**Headers:**

```http
Content-Type: application/json
```

**Request Body:**

```json
{
  "description": "Looking good is good business",
  "priority": "low",
  "dueDate": "2012-02-20"
}
```

## 5. Delete a Task

Deletes a specific todo task using its unique ID.

**Endpoint:**

```http
DELETE /api/todo/:id
```

**Example:**

```http
DELETE /api/todo/eb15e8aae92a93ebbbf6285d
```

---

## Task Properties

| Property | Description | Example |
|---|---|---|
| `title` | The title of the task | `"Buy some clothings"` |
| `description` | Details about the task | `"This is important"` |
| `priority` | The priority level of the task | `"low"` |
| `dueDate` | The task's due date | `"2026-12-20"` |

---

## Getting Started

Follow these steps to run the project locally:

1. Clone the repository.
2. Navigate into the project directory.
3. Install the project dependencies.
4. Configure your environment variables.
5. Start the development server.

Your API will be available at:

```http
http://localhost:3000/api/todo
```

## Testing the API

You can test the API endpoints using any API testing tool, such as:

- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)
- VS Code REST Client

## License

This project is open-source and available for learning and development purposes.
