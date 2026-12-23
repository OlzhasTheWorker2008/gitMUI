import { useState, useEffect } from 'react';
import * as client from '../scripts/supabaseClient.js';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';

function AdminTaskComponent() {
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
            const { data, error } = await client.db
                .from("user_tasks")
                .select("*");

            if (error) {
                console.error("Ошибка загрузки заданий:", error);
                return;
            }

            setTasks(data || []);
        }

        fetchTasks();
    }, [profileData]);

    // Обработчик изменений полей задания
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
        <Box
            id="workerTasksBox"
            sx={{
                width: '100%',
                textAlign: 'left'
            }}
        >
            {!profileData && (
                <Typography variant="body1" align="left">
                    Загрузка профиля...
                </Typography>
            )}

            {profileData && (
                <>
                    <Typography variant="h5" align="left" sx={{ mb: 2 }}>
                        Задания пользователей
                    </Typography>

                    <Box sx={{display: 'flex', gap: '10px', flexWrap: 'wrap', width: '100%'}} >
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
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    textAlign: 'left',
                                    width: 'fit-content',
                                    minWidth: '300px',
                                    maxWidth: '100%',
                                    backgroundColor: 'white',
                                    p: 3,
                                    borderRadius: 2,
                                    border: '1px solid #ccc',
                                    mb: 2,
                                    gap: 1
                                }}
                            >
                                <Typography variant="h6">
                                    {task.id}. {task.task_title}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    Пользователь: {task.user_id}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    Создано: {task.created_at}
                                </Typography>

                                <TextField
                                    className="task-board_task-desc"
                                    label="Описание задания"
                                    value={getTaskValue(task, 'task_desc')}
                                    onChange={handleChange(task.id, 'task_desc')}
                                    fullWidth
                                    multiline
                                />

                                <TextField
                                    className="task-board_task-comment"
                                    label="Комментарий"
                                    value={getTaskValue(task, 'task_comment')}
                                    onChange={handleChange(task.id, 'task_comment')}
                                    fullWidth
                                    multiline
                                />

                                <Box>
                                    <Typography variant="subtitle2">
                                        Статус задания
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
                                </Box>
                                
                                <Box>
                                    <Typography variant="subtitle2">
                                        Вердикт
                                    </Typography>

                                    <Select
                                        className="task-board_task-verdict"
                                        value={getTaskValue(task, 'task_verdict')}
                                        onChange={handleChange(task.id, 'task_verdict')}
                                        fullWidth
                                    >
                                        <MenuItem value="обновлено">
                                            обновлено
                                        </MenuItem>
                                        <MenuItem value="выполнено">
                                            выполнено
                                        </MenuItem>
                                        <MenuItem value="отсутствует">
                                            отсутствует
                                        </MenuItem>
                                    </Select>
                                </Box>
                                <Button onClick={() => handleTaskUpdate(task.id)}>Обновить</Button>
                            </Box>
                        ))
                    )}
                    </Box>
                </>
            )}
        </Box>
    );
}

export default AdminTaskComponent;