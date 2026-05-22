import { Trash2Icon } from "lucide-react"

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Dispatch, SetStateAction } from "react";

export function AlertDialogDeleteUser({userId, open, setOpenChange, confirmDelete }: { userId: number, open: boolean, setOpenChange: Dispatch<SetStateAction<boolean>>, confirmDelete: (id: number) => void }) {

    return (
        <AlertDialog open={open} onOpenChange={setOpenChange}>
            <AlertDialogContent size="sm">
                <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash2Icon />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Delete User?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure want to delete this User?.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline" onClick={() => setOpenChange(false)}>Cancel</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" onClick={() => confirmDelete(userId)}>Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
