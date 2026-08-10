import Database from 'better-sqlite3'
export interface Task{
    id?: number;
  title: string;
  done: boolean | number;
}

const db:InstanceType<typeof Database> = new Database('tasks.db');
db.pragma('journal_mode = WAL');

db.exec(`
    CREATE TABLE IF NOT EXISTS tasks(
    id  INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTERGER NOT NULL DEFAULT 0
    )`);

interface CountResult {
  count: number;
}

const countResult = db
.prepare('SELECT COUNT(*) AS count FROM tasks')
.get() as CountResult;

if (countResult.count === 0) {
  console.log('Database empty. Inserting 3 default tasks...');

  const insertTask = db.prepare('INSERT INTO tasks (title, done) VALUES (?, ?)');

  const seedData: Task[] = [
    { title: 'Complete Stage 0 setup', done: 1 },
    { title: 'Learn SQLite basic queries', done: 0 },
    { title: 'Build task REST API', done: 0 },
  ];

  const insertMany = db.transaction((tasks: Task[]) => {
    for (const task of tasks) {
      insertTask.run(task.title, task.done ? 1 : 0);
    }
  });

  insertMany(seedData);
} else {
  console.log(`Database already initialized with ${countResult.count} tasks.`);
}

export default db;