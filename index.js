import express from "express"

const app = express()

app.use(express.json())

app.get("/", (request,response)=>{
    response.json ({
        message:"backeend ativo "
    })
})

app.post("/creater-task",(request,response)=> {
    console.log(request,body)
})
app.listen(3020,()=>
{
    console.log("ebaaaaa")
})