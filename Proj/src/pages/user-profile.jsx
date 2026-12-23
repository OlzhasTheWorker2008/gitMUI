import { useState } from 'react'
import * as userService from '../scripts/checkUser.js'
import Header from '../components/header.jsx'
import UserProfilePanel from '../components/userProfilePanel.jsx'
import SidePanel from '../components/sidePanel.jsx'

import Box from '@mui/material/Box';
import '../css/user-profile.css'


function UserProfile() {
  const [count, setCount] = useState(0)


  return (
    <>
      <Box sx={{margin: 0, padding: 0, width: '100%', height: '100%' }} className="main-content">
        <Box sx={{padding: 2, bgcolor: "#c0c3c7d2", display: 'flex', flexDirection: 'column', gap: 10, alignContent:'flex-start'}}>
          <Header headerName="Company" sx={{padding: 0, width: '100%' , margin: 0}} />
          <Box sx={{backgroundColor: 'rgba(255, 255, 255, 0.07)', width: '100%', height: '100%' }} className="side-panel"><SidePanel/></Box>
        </Box>
        <Box>
          <Header headerName="ваш профиль" sx={{ margin: 0, padding: 0, width: '100%' }} />
          <Box sx={{backgroundColor: 'white', width: '100%', height: '100%' }} className="main-panel">
            <UserProfilePanel />
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default UserProfile