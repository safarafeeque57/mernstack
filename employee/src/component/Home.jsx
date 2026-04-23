import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Home() {
  const [employee, setEmployee] = useState([])

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/getemployees') // ✅ fixed URL
      console.log(res.data)
      setEmployee(res.data.employees) // ✅ fixed data access
    } catch (err) {
      console.log(err)
    }
  }
const deleteEMP =async(id)=>{
  const emp=await axios.delete(`http://localhost:5000/delete/${id}`);
  console.log(emp);

alert("succesfully deleted")
fetchData();
}
  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <Table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Salary</th>
            <th>Designation</th>
            <th>Action</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {employee.map((a, index) => (
            <tr key={a._id}>
              <td>{index + 1}</td>
              <td>{a.name}</td>
              <td>{a.age}</td>
              <td>{a.salary}</td>
              <td>{a.designation}</td>
              <td>
                <Link to={`/edit/${a._id}`}>
                  <button>Edit</button>
                </Link>
              </td>
              <td>
                <button onClick={()=>deleteEMP(a._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

export default Home