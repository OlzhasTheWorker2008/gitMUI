import { useState, useEffect } from 'react';
import * as client from '../scripts/supabaseClient.js';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';

function WorkerTaskComponent() {
    const [profileData, setProfileData] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [taskData, setTaskData] = useState({});

    useEffect(() => {
        async function fetchProfile() {
            const data = await client.connectUser();
            if (!data) {
                console.log("Профиль не найден.");
                return;
            }
            setProfileData(data);
        }
        fetchProfile();
    }, []);

    useEffect(() => {
        if (!profileData?.id) return;

        async function fetchTasks() {
            const { data, error } = await client.db.from("user_tasks").select("*").eq("user_id", profileData.id);
            if (error) {
                console.error("Ошибка загрузки заданий:", error);
                return;
            }

            setTasks(data || []);
        }
        fetchTasks();
    }, [profileData]);

    const handleChange = (taskId, field) => (event) => {
            const value = event.target.value;
    
            setTaskData(prev => ({
                ...prev,
                [taskId]: {
                    ...prev[taskId],
                    [field]: value
                }
            }));
        };
    
        // Получение актуального значения поля
    const getTaskValue = (task, field) => {
        return taskData[task.id]?.[field] ?? task[field] ?? '';
    };
    
    async function handleTaskUpdate(taskId){
        const task = tasks.find(task => task.id === taskId);
        if (!task) return;

        const updatedTask = {
            ...task,
            ...taskData[taskId]
        };
    
        const { data, error } = await client.db.from("user_tasks")
            .update({
                task_title: updatedTask.task_title,
                task_desc: updatedTask.task_desc,
                task_status: updatedTask.task_status,
                task_verdict: updatedTask.task_verdict,
                task_comment: updatedTask.task_comment})
            .eq("id", task.id).select();
    
        if (error) {
            console.error("Ошибка обновления задания:", error);
            return;
        }
        console.log("Задание обновлено:", data);
    }

    return (
        <Box id="workerTasksBox" sx={{ textAlign: 'left', width: '100%', maxWidth: 'none', flex: '1 1 100%'}}>
        {!profileData && (
            <Typography variant="body1" align="left">
                Загрузка профиля...
            </Typography>
        )}

        {profileData && (
            <>
                <Typography variant="h5" align="left" sx={{ mb: 2 }}>
                    Задания пользователя
                </Typography>
                <Box sx={{display: 'flex', gap: '10px', flexWrap: 'wrap', width: '100%'}}>
                    {tasks.length === 0 ? (
                        <Typography variant="body1" align="left">
                            Заданий пока нет.
                        </Typography>
                    ) : (
                        tasks.map(task => (
                            <Box
                                key={task.id}
                                className="task-board_task"
                                sx={{
                                    backgroundColor: 'white',
                                    p: 3,
                                    borderRadius: 2,
                                    border: '1px solid #ccc',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    textAlign: 'left',
                                    boxSizing: 'border-box',
                                    maxWidth: '400px'
                                }}
                            >
                                <Typography variant="h6" align="left" sx={{ mb: 1 }}>
                                    {task.id}. {task.task_title}
                                </Typography>

                                <Typography variant="body2" color="text.secondary" align="left">
                                    {task.created_at}
                                </Typography>

                                <Typography variant="body1" align="left" sx={{ mt: 1 }}>
                                    {task.task_desc}
                                </Typography>

                                <Select
                                        className="task-board_task-status"
                                        value={getTaskValue(task, 'task_status')}
                                        onChange={handleChange(task.id, 'task_status')}
                                        fullWidth
                                    >
                                        <MenuItem value="Незавершенно">
                                            Незавершенно
                                        </MenuItem>
                                        <MenuItem value="В работе">
                                            В работе
                                        </MenuItem>
                                        <MenuItem value="Отправлено на проверку">
                                            Отправлено на проверку
                                        </MenuItem>
                                        <MenuItem value="Не принят">
                                            Не принят
                                        </MenuItem>
                                    </Select>

                                {task.task_comment && (
                                    <Typography variant="body1" align="left" sx={{ mt: 1 }}>
                                        Комментарий: {task.task_comment}
                                    </Typography>
                                )}

                                {task.task_verdict && (
                                    <Typography variant="body1" align="left" sx={{ mt: 1 }}>
                                        Вердикт: {task.task_verdict}
                                    </Typography>
                                )}
                                <Button onClick={() => handleTaskUpdate(task.id)}>Отправить</Button>
                            </Box>
                        ))
                    )}
                </Box>
            </>
        )}
    </Box>
    );
}

export default WorkerTaskComponent;
