import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import * as client from '../scripts/supabaseClient.js';
import { useNavigate } from "react-router-dom";

function SidePanel(){
    const navigate = useNavigate();
    return(
    <>
        <Box sx={{display: 'flex', flexDirection: 'column', gap: 1, padding: '2px', bgcolor: "#c0c3c7d2"}}>
            <Button onClick={() => navigate("/user-profile")} sx={{color: "#F8FAFC", bgcolor: '#2563EB'}}>Профиль</Button>
            <Button onClick={() => navigate("/user-tasks")} sx={{color: "#F8FAFC", bgcolor: '#2563EB'}}>Задания</Button>
        </Box>
    </>
    )
}
export default SidePanel;