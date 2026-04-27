const express=require("express")
const notesModel=require("./model/notes.model")
const app=express()

app.post('/notes', (req,res)=>{
    const {title,description}= req.body

   const noting= notesModel.create({
        title,description
    })
    res.status(201).json({
        message:"noteing creation is complete",
        noting
    })
})

module.exports=app