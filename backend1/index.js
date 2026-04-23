import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import employee from "./employee.js";

mongoose.connect("mongodb://localhost:27017/EMP")
  .then(() => {
    console.log("MongoDB connected successfully")
  })
  .catch((error) => {
    console.error("MongoDB connection error", error)
  })

const server = express()

server.use(express.json())
server.use(cors({ origin: "*" }))

// ADD EMPLOYEE
server.post('/addemployee', async (req, res) => {
  try {
    const { name, age, salary, designation } = req.body

    const emp = new employee({
      name,
      age,
      salary,
      designation
    })

    await emp.save()

    res.status(200).json({ message: "Employee created successfully" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET EMPLOYEES
server.get('/getemployees', async (req, res) => {
  try {
    const employees = await employee.find()
    res.status(200).json({ employees })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

server.delete("/delete/:id",async(req,res)=>{
    try {
    const result = await employee.findByIdAndDelete(req.params.id)
    res.status(200).json({ result })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
        
    });
// SERVER START
server.listen(5000, () => {
  console.log("Server started on port 5000")
})