import { useState } from 'react'
import Header from '../components/header.jsx'
import AuthPanel from '../components/authPanel.jsx'
import UserProfile from '../pages/user-profile.jsx'
import * as userService from '../scripts/checkUser.js'



function LoggedOut() {
  const [count, setCount] = useState(0)
  return (
    <>
      <Header headerName="Войдите в систему" sx={{ margin: 0, padding: 0, width: '100%' }} />
      <AuthPanel />
    </>
  )
}

export default LoggedOut