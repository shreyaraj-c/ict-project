import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasic = () => {
    var[name,setName]=useState("shreya")
    var[a,seta]=useState("")
    const inputHandler=(e)=>{
      
        setName(e.target.value)
    }
    const submit=()=>{
      seta(name)
      
    }
  return (
    <div>
    <br /><br /><br />
    <h1>WELCOME {a}</h1> 
    <TextField variant='outlined'onChange={inputHandler} /><br /><br />
    <Button variant='contained' onClick={submit}>add</Button>
    </div>
  )
}

export default StateBasic
