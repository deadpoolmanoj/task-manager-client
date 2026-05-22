'use client'

import { useEffect, useState } from 'react'
import UserRowCard from './user-row-card';
import { BASE_URL } from '@/lib/all-constants';
import { User } from '@/shared/types/user';
import { toast } from 'sonner';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { AddUserForm } from './add-user-from';
import { AlertDialogDeleteUser } from './ui/delete-User-confo';
import { useAuth } from '@/app/context/authContext';
import { useRouter } from 'next/navigation';

const defaultUser: User = {
  id: 0,
  adminId: 0,
  email: '',
  name: '',
  password: '',
  role: 'user'
}

const UsersList = () => {
  const [users, setUsers] = useState<User[]>();
  const [open, setOpen] = useState<boolean>(false);
  const [user, setUser] = useState<User>(defaultUser);

  const { accessToken, user: curUser } = useAuth()

  const [activeUserId, setActiveUserId] = useState<number>(0)

  const { accessToken: token } = useAuth()

  useEffect(() => {

    if (curUser?.role === 'user') return

    const fetchUsers = async () => {
      const res = await fetch(`/api/v1/users`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          }
        })

      const response = await res.json();

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      setUsers(response.data);
    }

    fetchUsers();
  }, [])

  const showEditForm = (id: number) => {
    const chosenUser = users?.find((user) => user.id === id);
    if (chosenUser) {
      setUser(chosenUser);
    };
    setOpen(true);
  }

  const openAddEditDialog = () => {
    setUser(defaultUser)
    setOpen(true)
  }

  const [openDeleteAlert, setOpenDeleteAlert] = useState<boolean>(false)

  const handleDeletion = (id: number) => {
    setActiveUserId(id)
    setOpenDeleteAlert(true)
  }

  const deleteUser = async (id: number) => {
    const res = await fetch(`/api/v1/users/${id}`, {
      method: "Delete",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    });

    const response = await res.json()

    console.log(response);
    

    if (!response.success) {
      toast.error(response.message);
      return
    }

    setUsers((prev) => {
      const currentUsers = prev || [];
      const users = currentUsers.filter(currentUser => currentUser.id !== id);
      return users;
    })
  }

  return (
    <>
      <AlertDialogDeleteUser setOpenChange={setOpenDeleteAlert} open={openDeleteAlert} userId={activeUserId} confirmDelete={deleteUser} />
      <AddUserForm open={open} setOpen={setOpen} user={user} setUsers={setUsers} />
      <div className='w-3xl flex flex-col gap-2'>
        <div className=' w-90 md:w-3xl py-2 pb-4'>
          <h1 className='font-bold text-1xl md:text-2xl'>All Users</h1>
        </div>
        <div className='w-90 flex md:w-3xl justify-between pb-4'>

          <div className='flex gap-4'>
            <Input type='search' placeholder='Search for users...' />
            <Button variant={'outline'}>Search</Button>
          </div>
          <Button onClick={openAddEditDialog}>Add User</Button>
        </div>
        {users?.map((user) => (
          <UserRowCard key={user.id} user={user} handleUserDelete={handleDeletion} showUserEditForm={showEditForm} />
        ))
        }
      </div>
    </>
  )
}

export default UsersList