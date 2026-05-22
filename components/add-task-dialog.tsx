'use client'

import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Task } from '@/shared/types/task';
import { Textarea } from "./ui/textarea";

export default function AddTaskDialog({
  open,
  onOpenChange,
  task,
  handleSaveData
}: {
  open: boolean,
  onOpenChange: Dispatch<SetStateAction<boolean>>,
  task: Task,
  handleSaveData: (task: Task) => void
}) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState("")
  const [desc, setDesc] = useState("")
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    setIsSubmitting(false)
    setTitle(task.text)
    setDesc(task.description || '')
  }, [open, task])

  const onSave = () => {
    setIsSubmitting(true);
    if (!title.trim()) {
      setError("Task title is required.")
      return
    }

    if (title.length < 2) {
      setError("Title cannot be less than 2 characters.")
      setIsSubmitting(false)
      return
    }

    setError("")
    onOpenChange(false)
    handleSaveData({
      id: task.id,
      text: title.trim(),
      description: desc.trim(),
      userId: task.userId || 0
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="task-title">Title</Label>
            <Input
              id="task-title"
              placeholder="Enter task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}
            <Textarea className="w-full wrap-break-word resize-none" placeholder="Add description..." onChange={(e) => setDesc(e.target.value)} value={desc} />

          </div>
          <Button onClick={onSave} className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Task'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}