'use client'

import AddTaskDialog from '@/components/add-task-dialog';
import TaskCard from '@/components/task-row-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react'

import { Task } from '@/shared/types/task';
import { toast } from 'sonner';
import { AlertDialogDestructive } from '@/components/ui/delete-conformation';
import { ButtonGroup, ButtonGroupSeparator } from '@/components/ui/button-group';
import { Separator } from '@/components/ui/separator';
import UsersList from '@/components/user-list';
import { useAuth } from '../context/authContext';

const DashBoardPage = () => {
    const [tasks, setTasks] = useState<Task[]>([])
    const [open, setOpen] = useState<boolean>(false);
    const [openAlert, setAlertOpen] = useState<boolean>(false);
    const [taskToBeDeletedId, setTaskToBeDeletedId] = useState<number>();
    const [showTasks, setShowTasks] = useState<boolean>(true);
    const [isUserAdmin, setIsUserAdmin] = useState<boolean>(false);

    const [task, setTask] = useState<Task | undefined>({
        id: 0,
        text: '',
        userId: 0
    });

    const router = useRouter()

    const { accessToken, user, isLoading } = useAuth()

    useEffect(() => {
        if (isLoading) return;

        if (!accessToken || !user) {
            router.push('/login');
            return
        }

        if (user.role === 'admin') {
            setIsUserAdmin(true);
            setShowTasks(false);
        }

        const fetchTasks = async () => {
            const res = await fetch(`/api/v1/tasks`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                    }
                })
            const response = await res.json()

            if (!response.success) {
                toast.error(response.message);
                return
            }
            setTasks(response.data)
        }
        fetchTasks()
    }, [isLoading, accessToken, user])

    function handleDialogOpen() {
        setTask({
            id: 0,
            text: '',
            userId: 0,
        })
        setOpen(true)
    }

    function handleEditTask(id: number) {
        const task = tasks.find((t) => t.id === id);
        setTask(task)
        setOpen(true)
    }

    const getTokenAndUser = () => {
        return { token: accessToken, user }
    }

    const handleSaveTask = async (task: Task) => {
        const { token, user } = getTokenAndUser();

        if (!user) return

        const res = await fetch(`/api/v1/tasks`, {
            method: task.id > 0 ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                id: task.id ?? 0,
                text: task.text,
                description: task.description
            })
        });

        const response = await res.json();

        if (!response.success) {
            toast.error(response.message);
            return
        }

        setTasks((prev) => {
            const exists = prev.some(t => t.id === response.data.id);
            if (exists) {
                return prev.map(t => t.id === response.data.id ? response.data : t);
            } else {
                return [...prev, response.data];
            }
        });
        setOpen(false);
    }

    const handleDeleteTask = (id: number) => {
        setTaskToBeDeletedId(id);
        setAlertOpen(true);
    }

    const confirmDeleteTask = async (id: number) => {
        const { user, token } = getTokenAndUser();

        if (!user) return

        const res = await fetch(`/api/v1/tasks/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });

        const response = await res.json()

        if (!response.success) {
            toast.error(response.message);
        }

        setTasks((prev) => {
            return prev.filter(task => task.id !== id)
        });
    }

    return (
        <>
            <AddTaskDialog open={open} onOpenChange={setOpen} task={task!} handleSaveData={handleSaveTask} />
            <AlertDialogDestructive taskId={taskToBeDeletedId || 0} confirmDelete={confirmDeleteTask} open={openAlert} setOpenChange={setAlertOpen} />
            <div className='w-full min-h-screen bg-background flex flex-col items-center pt-8'>
                {isUserAdmin && (
                    <>
                        <div className='w-90 md:w-3xl justify-between'>
                            <ButtonGroup>
                                <Button variant={`${showTasks ? 'outline' : 'default'}`} size="lg" className='px-8' onClick={() => { setShowTasks(false) }}>
                                    All Users
                                </Button>
                                <ButtonGroupSeparator />
                                <Button variant={`${!showTasks ? 'outline' : 'default'}`} size="lg" className='px-8' onClick={() => { setShowTasks(true) }}>
                                    Your Tasks
                                </Button>
                            </ButtonGroup>
                        </div>
                        <div className=' w-90 md:w-3xl pt-4'>
                            <Separator />
                        </div>
                    </>
                )}
                {showTasks ? (
                    <>
                        <div className=' w-90 md:w-3xl py-2 pb-4'>
                            <h1 className='font-bold text-1xl md:text-2xl'>Tasks</h1>
                        </div>
                        <div className='w-90 flex md:w-3xl justify-between pb-4'>

                            <div className='flex gap-4'>
                                <Input type='search' placeholder='Search for tasks...' />
                                <Button variant={'outline'}>Search</Button>
                            </div>
                            <Button onClick={handleDialogOpen}>Add Task</Button>
                        </div>
                        <div className='w-90 md:w-3xl flex flex-col gap-2'>

                            {tasks.map((task) => (
                                <TaskCard key={task.id} task={task} showEditForm={handleEditTask} handleDelete={handleDeleteTask} />
                            ))}
                        </div>
                    </>
                ) : (
                    <UsersList />
                )}
            </div>
        </>
    )
}

export default DashBoardPage