import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Header from '../components/header.jsx';
import Typography from '@mui/material/Typography';

import { db } from '../scripts/supabaseClient.js';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

function AuthPanel() {
    const regFormStatus = document.getElementById("regFormStatus");
    const loginFormStatus = document.getElementById("loginFormStatus");
    const navigate = useNavigate();
    const [isRegistering, setIsRegistering] = useState(true);

    const sessionData = db.auth.getSession();
    if(sessionData.session){
        navigate("/user-profile");
    }

    const handleLogin = async () => {
        const {data: sessionData} = await db.auth.getSession();
        if(sessionData.session){
            navigate("/user-profile");
        }
        const {data, error} = await db.auth.signInWithPassword({
            email: email,
            password: password,
        });
        if(error){
            console.error("ошибка входа:", error);
            if(error.message.includes("Invalid login credentials")){
                loginFormStatus.textContent = "Неверный email или пароль!";
            }
            if(error.message.includes("missing email")){
                loginFormStatus.textContent = "Все поля должны быть заполнены!";
            }
        }
        else{
            console.log("пользователь вошел:", data);
            navigate("/user-profile");
        }
    }

    const handleRegister = async () => {
        const {data: sessionData} = await db.auth.getSession();
        if(sessionData.session){
            navigate("/user-profile");
        }
        const { data, error } = await db.auth.signUp({
            email: email,
            password: password
        });
        if (error) {
            console.error("ошибка:", error);
            regFormStatus.textContent = "Ошибка при регистрации";
            if(error.message.includes("already registered")){
                regFormStatus.textContent = "Пользователь с таким email уже зарегистрирован!";
            }
            if(error.message.includes("Unable to validate email address")){
                regFormStatus.textContent = "Введите действительный Email!"
            }
            if(error.message.includes("Anonymous sign-ins are disabled")){
                regFormStatus.textContent = "Все поля должны быть заполнены!"
            }
            return;
        }
        else{
            console.log("данные отправлены:", data);
        }

        const {data: userData, error: userError} = await db.from("users").insert({id: data.user.id, email: data.user.email}).select();
        if (userError) {
            console.error("ошибка:", userError);
            return;
        }
        else{
            console.log("данные записаны в таблицу:", userData);
        }
    }

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <>          
        <Box sx={{
            backgroundColor: 'white',
            padding: 5,
            borderRadius: 10,
            border: '1px solid #ccc',
            width: '70%',
            margin: '0 auto',
            }}>
            <Box sx={{
                display: isRegistering ? 'flex' : 'none',
                flexDirection: 'column',
                gap: 2}}>
                <TextField type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} variant="outlined" fullWidth margin="normal" />
                <TextField type="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} variant="outlined" fullWidth margin="normal" />
                <Typography variant="body1" color="error" id="regFormStatus" sx={{ textAlign: 'left', color: 'red' }}></Typography>
                <Button variant="contained" color="primary" fullWidth sx={{
                    backgroundColor: '#000000',
                    '&:hover': {
                        backgroundColor: '#ffffff',
                        color: '#000000',
                    },
                }} onClick={handleRegister}>
                    Зарегистрироваться
                </Button>
                <Button variant="outlined" color="primary" fullWidth sx={{
                    borderColor: '#8797ff',
                    color: '#8797ff',
                    '&:hover': {
                        borderColor: '#000000',
                        backgroundColor: '#8797ff',
                        color: '#ffffff',
                    },
                }} onClick={() => setIsRegistering(false)}>
                    Уже есть аккаунт? Войти
                </Button>
            </Box>

            <Box sx={{
                display: !isRegistering ? 'flex' : 'none',
                flexDirection: 'column',
                gap: 2}}>
                <TextField type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} variant="outlined" fullWidth margin="normal" />
                <TextField type="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} variant="outlined" fullWidth margin="normal" />
                <Typography variant="body1" color="error" id="loginFormStatus" sx={{ textAlign: 'left', color: 'red' }}></Typography>
                <Button variant="contained" color="primary" fullWidth sx={{
                    backgroundColor: '#000000',
                    '&:hover': {
                        backgroundColor: '#ffffff',
                        color: '#000000',
                    },
                }} onClick={handleLogin}>
                    Войти
                </Button>
                <Button variant="outlined" color="primary" fullWidth sx={{
                    borderColor: '#8797ff',
                    color: '#8797ff',
                    '&:hover': {
                        borderColor: '#000000',
                        backgroundColor: '#8797ff',
                        color: '#ffffff',
                    },
                }} onClick={() => setIsRegistering(true)}>
                    Нет аккаунта? Зарегистрироваться
                </Button>
            </Box>
        </Box>
        </>
    );
}
export default AuthPanel;