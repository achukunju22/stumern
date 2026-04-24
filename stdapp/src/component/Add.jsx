import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React,{use, useState} from 'react'
import {useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
  var navigate = useNavigate();
  var location = useLocation();
  console.log(location);

  const[Student,setStudents] = useState({Name:"",Age:"",Dept:"",Mark:""})
  
  const inputHandler =  (e) => {
    setStudents({...Student,[e.target.name]: e.target.value})
    console.log(Student)
  }
  const adddata = () => {
    axios.post("http://localhost:3000/add",Student)
    .then((res) => {
      alert(res.data)
      Navigate('/view')
    });
  };
  return (
    <div>
        <h1>Add Student</h1>

        <TextField label='Name' name='Name' value={Student.Name}
         variant='outlined' onChange={inputHandler} /><br /><br />
        <TextField label='Age' name='Age' value={Student.Age}
         variant='outlined' onChange={inputHandler} /><br /><br />
        <TextField label='Department' name='Dept' value={Student.Dept}
         variant='outlined' onChange={inputHandler} /><br /><br />
        <TextField label='Mark' name='Mark' value={Student.Mark}
        variant='outlined' onChange={inputHandler} /><br /><br />
        
        <Button variant='contained' onClick={adddata}>Add Student</Button>
    </div>
  )
}

export default Add