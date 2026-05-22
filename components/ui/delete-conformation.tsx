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
import { Button } from "@/components/ui/button"
import { Dispatch, SetStateAction } from "react";

export function AlertDialogDestructive({ taskId, open, setOpenChange, confirmDelete }: { taskId: number, open: boolean, setOpenChange: Dispatch<SetStateAction<boolean>>, confirmDelete: (id: number) => void }) {

    return (
        <AlertDialog open={open} onOpenChange={setOpenChange}>
            <AlertDialogContent size="sm">
                <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash2Icon />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Delete Task?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure want to delete this task?.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline" onClick={() => setOpenChange(false)}>Cancel</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" onClick={() => confirmDelete(taskId)}>Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
