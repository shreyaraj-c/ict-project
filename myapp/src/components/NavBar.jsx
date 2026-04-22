import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <AppBar> 
        <Toolbar>
            <h3>myapp</h3>&nbsp;
            <Link to="/">
            <Button variant='contained'color='success'>Login</Button></Link>&nbsp;
            <Link to="/s">
            <Button variant='contained'color='success'>signup</Button></Link>&nbsp;
            <Link to="/state">
            <Button variant='contained'color='success'>StateBasic</Button></Link>&nbsp;
             <Link to="/n">
            <Button variant='contained'color='success'>Name</Button></Link>&nbsp;
            <Link to="/api">
            <Button variant='contained'color='success'>Api</Button></Link>&nbsp;
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default NavBar
