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


app.post ('/tasks',(req,res)=>{
    const title = req.body.title as string
    if(!title) return res.status(400).send({error:"task cant be empty"})
    const id = (list.at(-1)!.id) + 1.

    list.push({id,title,done:false})
    return res.status(201).json({id,title,done:false})
    
})

app.put('/tasks/:id' , (req,res)=>{
    const id = Number(req.params.id)
    const {title,done} = req.body
    const task = list.find((tk)=>{return tk.id === id})
    if (!task) return res.status(404).json({error:"Unknown id"})
    if (title == undefined && done == undefined) return res.status(400).json({error:"Empty/invalid body"})
   if (title !== undefined) task.title = title;
    if (done !== undefined) task.done = done;
    return res.status(200).json({task})
})
app.delete('/tasks/:id', (req,res)=>{
    const id = Number(req.params.id)
    const taskIndex = list.findIndex((tk)=>{ return tk.id == id})
    if(taskIndex == -1) res.status(404).json({error:"Id not found"})
    list.splice(taskIndex,1)
    console.log(list)
    return res.status(204).send()
})

app.listen(port,()=>{
    console.log(`server running on ${port}`);
})
