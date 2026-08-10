import express from "express"
import swaggerUi from "swagger-ui-express"
import { createRequire } from "node:module";
import db , {Task} from "./db.js";



const app = express();
app.use(express.json())
const port = 3000

const require = createRequire(import.meta.url);

const swaggerDocument = require("../openapi.json");

// Wire up Swagger UI middleware
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
const list = [{id:1, title:"task1",done:true},{id:2, title:"task2",done:true},{id:3, title:"task3",done:false}]

app.get('/task',(req,res)=>{
    const list = db.prepare('SELECT * FROM tasks').all() as Task[]
     res.status(200).json(list)
    })
app.get('/task/:id',(req,res)=>{
    const id = Number(req.params.id) 
    const task=
    db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as Task | undefined;
    if (task) return res.status(200).json({task})
    return res.status(404).json({error:`Task ${id} not found`})
    
    })


app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Title is required and must be a string' });
  }

  const info = db.prepare('INSERT INTO tasks (title, done) VALUES (?, 0)').run(title);
  

  res.status(201).json({
    id: Number(info.lastInsertRowid),
    title,
    done: 0,
  });
});

app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, done } = req.body;

  const task = db
    .prepare('SELECT * FROM tasks WHERE id = ?')
    .get(id) as Task | undefined;

  if (!task) {
    return res.status(404).json({ error: 'Unknown id' });
  }

  const finalTitle = title !== undefined ? title : task.title;
  const rawDone = done !== undefined ? done : task.done;
  const finalDone = rawDone ? 1 : 0;
  db.prepare('UPDATE tasks SET title = ?, done = ? WHERE id = ?')

  const updatedTask: Task = {
    id, 
    title: finalTitle,
    done: finalDone,
  };

  return res.status(200).json({ task: updatedTask });
});

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  const info = db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Id not found' });
  }

  return res.status(204).send();
});

app.listen(port,()=>{
    console.log(`server running on ${port}`);
})
