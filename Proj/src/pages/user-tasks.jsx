import { useState, useEffect } from 'react';
import { connectUser } from '../scripts/supabaseClient.js';

import Header from '../components/header.jsx';
import WorkerTaskComponent from '../components/userWorkerTask.jsx';
import AdminTaskComponent from '../components/userAdminTask.jsx';
import SidePanel from '../components/sidePanel.jsx';

import Box from '@mui/material/Box';
import '../css/user-profile.css';

function UserTasks() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const data = await connectUser();

        if (!data) {
          console.log("Профиль не найден.");
          return;
        }

        setProfileData(data);
      } catch (error) {
        console.error("Ошибка загрузки профиля:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (!profileData) {
    return <div>Профиль не найден.</div>;
  }

  return (
    <>
      <Box sx={{margin: 0, padding: 0, width: '100%', height: '100%' }} className="main-content">
        <Box sx={{padding: 2, bgcolor: "#c0c3c7d2", display: 'flex', flexDirection: 'column', gap: 10, alignContent:'flex-start'}}>
          <Header headerName="Company" sx={{padding: 0, width: '100%' , margin: 0}} />
          <Box sx={{backgroundColor: 'rgba(255, 255, 255, 0.07)', width: '100%', height: '100%' }} className="side-panel"><SidePanel/></Box>
        </Box>
        <Box>
          <Header headerName="Задания" sx={{ margin: 0, padding: 0, width: '100%' }} />
          <Box
            sx={{
              backgroundColor: 'white',
              width: '100%',
              height: '100%',
            }}
            className="main-panel"
          >
            {profileData.user_role === "admin" ? (
              <AdminTaskComponent />
            ) : (
              <WorkerTaskComponent />
            )}
          </Box>
        </Box>
      </Box>
    
    </>
  );
}

export default UserTasks;
