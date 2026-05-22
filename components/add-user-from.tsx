import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog"

import { Dispatch, SetStateAction } from "react";
import { CreateUserForm } from "./create-user-form";
import { User } from "@/shared/types/user";

export function AddUserForm({ open, setOpen, user, setUsers }: { open: boolean, setOpen: Dispatch<SetStateAction<boolean>>, user: User, setUsers: Dispatch<SetStateAction<User[] | undefined>> }) {
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-md">
                <DialogHeader className="hidden">

                    <DialogTitle>
                        Create User
                    </DialogTitle>

                    <DialogDescription>
                        Create a new user account.
                    </DialogDescription>

                </DialogHeader>

                <CreateUserForm
                    open={open}
                    setOpen={setOpen}
                    user={user} setUsers={setUsers}
                />

            </DialogContent>
        </Dialog>
    )
}
