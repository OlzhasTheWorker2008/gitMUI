import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import * as client from '../scripts/supabaseClient.js';
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";

function loadProfile() {
    const [profileData, setProfileData] = useState(null);
    const navigate = useNavigate();

    const fetchProfile = async () => {
        const data = await client.connectUser();
        if (!data) {
            console.log("Профиль не найден. Пожалуйста, войдите в систему.");
        } else {
            setProfileData(data);
        }
    };

    async function handleLogout() {
        const { error } = await client.db.auth.signOut();
        if (error) {
            console.error("ошибка при выходе:", error);
        } else {
            navigate("/");
        }
    }

    useEffect(() => {
        fetchProfile();
    }, []);

    return (
        <>          
            <Box>
                <Typography variant="h4">Профиль пользователя</Typography>
                {profileData ? (
                    <Box>
                        <Typography variant="body1">Email: {profileData.email}</Typography>
                        <Typography variant="body1">Роль: {profileData.user_role}</Typography>
                        <Typography variant="body1">Создан: {profileData.created_at}</Typography>
                        <Typography variant="body1">UID: {profileData.id}</Typography>
                        <Button variant="contained" color="primary" onClick={handleLogout} sx={{ marginTop: 2 }}>
                            Выйти из системы
                        </Button>
                    </Box>
                ) : (
                    <Typography variant="body1">Профиль не найден</Typography>
                )}
            </Box>
        </>
    );
}
export default loadProfile;