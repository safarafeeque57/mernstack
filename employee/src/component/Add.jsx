import axios from 'axios';
import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function Add() {
  const[name,setName]=useState("")
  const[age,setAge]=useState("")
  const[salary,setSalary]=useState("")
  const[designation,setDesignation]=useState("")
  const handlesubmit=async(e)=>{
    e.preventDefault()
    console.log("hi")
    console.log(name)
    const body={name,age,salary,designation}
    const send=await axios.post('http://localhost:5000/addemployee',body)
    alert('employee created')
  }
  return (
    <div>
      <h1 className='text-center'>add employee data</h1>
    <Form className='w-50 m-auto'>
      <Form.Group className="mb-3" controlId="formBasicname">
        <Form.Label>name</Form.Label>
        <Form.Control type="text" placeholder="Enter name" onChange={(e)=>setName(e.target.value)} />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
        </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicage">
        <Form.Label>age</Form.Label>
        <Form.Control type="number" placeholder="Enter age" onChange={(e)=>setAge(e.target.value)} />

      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicsalary">
        <Form.Label>salary</Form.Label>
        <Form.Control type="number" placeholder="Enter salary" onChange={(e)=>setSalary(e.target.value)} />
      </Form.Group>
     
     
  

    
  
      <Form.Group className="mb-3" controlId="formBasicdesignation">
        <Form.Label>designation</Form.Label>
        <Form.Control type="text" placeholder="Enter designation" onChange={(e)=>setDesignation(e.target.value)} />
        <Form.Text className="text-muted">
        </Form.Text>
      </Form.Group>
      <Button variant="primary" type="submit" onClick={(e)=>{handlesubmit(e)}}>
        Submit
      </Button>
    </Form>
</div>
  )
}

export default Add