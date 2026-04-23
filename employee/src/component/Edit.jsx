import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function Edit() {
  return (
    <div> 
      <h1 className='text-center'>edit</h1>
      <Form className='w-50 m-auto'>
      <Form.Group className="mb-3" controlId="formBasicname">
        <Form.Label>name</Form.Label>
        <Form.Control type="text" placeholder="Enter name" />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
        </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicage">
        <Form.Label>age</Form.Label>
        <Form.Control type="number" placeholder="Enter age" />

      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicsalary">
        <Form.Label>salary</Form.Label>
        <Form.Control type="number" placeholder="Enter salary" />
      </Form.Group>
     
     
  

      <Form.Group className="mb-3" controlId="formBasicdesignation">
        <Form.Label>designation</Form.Label>
        <Form.Control type="text" placeholder="Enter designation" />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form></div>
  )
}

export default Edit