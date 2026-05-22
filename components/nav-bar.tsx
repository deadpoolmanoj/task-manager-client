'use client'

import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import Logo from './logo';
import { Button } from './ui/button';
import { Moon, Sun } from 'lucide-react';
import { AlertDialogDestructiveLogout } from './logout-conformation';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/authContext';

const NavBar = ({ isDark, themeToggle }: { isDark: boolean, themeToggle: Dispatch<SetStateAction<boolean>> }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const { user, logout } = useAuth()
  const router = useRouter()

  const logOut = async () => {
    setIsLoggingOut(true)
    try {
      await logout()          
      router.push('/login')   
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <>
      <AlertDialogDestructiveLogout setOpenChange={setOpen} open={open} confirmLogout={logOut} />
      <div className='border-b border-border h-16 w-full flex justify-between items-center px-4'>
        <Logo />
        <div className='flex justify-center gap-4'>
          <button onClick={() => themeToggle((prev) => !prev)}>
            {isDark ? <Sun /> : <Moon />}
          </button>
          {user && (
            <Button
              variant='destructive'
              onClick={() => setOpen(true)}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? "Logging out..." : "Logout"}
            </Button>
          )}
        </div>
      </div>
    </>
  )
}
export default NavBar