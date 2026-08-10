# Educational Tasks API (Node.js + SQLite)

A lightweight **Node.js + TypeScript** REST API for managing tasks, powered by **SQLite** using `better-sqlite3`.

---

## 💡 Why SQLite Was Chosen

- **Zero Configuration:** SQLite is a serverless, file-based database engine that requires no external server setup, local daemon installation, or user account configuration.
- **Portable & Self-Contained:** The database file is created automatically on application startup if it does not exist, allowing anyone to clone the repository and run the project immediately.
- **Fast & Simple:** Using `better-sqlite3` provides fast, synchronous database access without unnecessary asynchronous boilerplate, making it ideal for educational projects.

---

## 📁 Database Storage

The SQLite database is stored locally in the project root:

```text
/tasks.db
```

---

## 🚀 Getting Started

### 1. Prerequisites

- Node.js **v18** or later

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

---

## ⚙️ Automatic Database Initialization

When the application starts, it automatically:

- Creates the `tasks.db` database if it doesn't already exist.
- Creates the `tasks` table if it is missing.
- Inserts three sample tasks if the table is empty.

---

## 🔍 Database Viewer

### Database Viewer Screenshot

Below is a screenshot of the `tasks` table viewed using **DB Browser for SQLite**.

> Replace this placeholder with your screenshot.

```md
![Database Viewer](images/database-viewer.png)
```

---

## 📝 Example SQL Query

The following parameterized SQL query safely updates an existing task:

```sql
UPDATE tasks
SET title = :title,
    done = :done
WHERE id = :id;
```

### Using `better-sqlite3`

```typescript
const updateTask = db.prepare(`
  UPDATE tasks
  SET title = :title,
      done = :done
  WHERE id = :id
`);

updateTask.run({
  id: 1,
  title: "Complete Stage 5 Documentation",
  done: 1
});
```
