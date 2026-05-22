'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User } from '@/shared/types/user'
import { Button } from "./ui/button";
import { useAuth } from "@/app/context/authContext";

export default function UserRowCard({ user, showUserEditForm, handleUserDelete }: { user: User, showUserEditForm: (id: number) => void, handleUserDelete: (id: number) => void }) {

    const { user: curUser } = useAuth()

    return (
        <Card key={user.id} className="shadow-sm">
            <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                    <div className="px-4 flex flex-col gap-2">
                        <div className="flex gap-2 items-center">
                            <span className="text-[15px] md:text-[18px] "> {/* font-medium line-through text-muted-foreground  */}
                                {user.name}
                            </span>
                            <Badge>{user.role}</Badge> {curUser?.id === user.id ? '[ You ] ' : ''}
                        </div>
                        <p className="text-muted-foreground">
                            {user.email}
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <Button variant={'outline'} onClick={() => showUserEditForm(user.id)}> Edit </Button>
                    <Button variant={'destructive'} onClick={() => handleUserDelete(user.id)}> Delete </Button>
                </div>
            </CardContent>
        </Card>
    )
}