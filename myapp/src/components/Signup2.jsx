import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup2 = () => {
  return (
    <div>
        <TextField label="username" variant="outlined"/> <br /><br />
        <TextField label="email" variant="outlined"/> <br /><br />
        <TextField label="password" variant="outlined" type='password'/><br /><br />
        <Button variant="contained">Signup</Button>

    </div>
  )
}

export default Signup2
