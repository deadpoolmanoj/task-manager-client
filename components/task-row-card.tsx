'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Task } from '@/shared/types/task'
import { Button } from "./ui/button";

export default function TaskCard({ task, showEditForm, handleDelete }: { task: Task, showEditForm: (id: number) => void, handleDelete: (id: number) => void }) {
  return (
    <Card key={task.id} className="shadow-sm">
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Checkbox
            checked={false}
          // onCheckedChange={() => toggle(task.id)}
          />
          <div className="px-4 flex flex-col gap-2">
             <span className="text-[15px] "> {/* font-medium line-through text-muted-foreground  */}
              {task.text}
            </span>
            <p className="text-muted-foreground">
              {task.description}
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant={'outline'} onClick={() => showEditForm(task.id)}> Edit </Button>
          <Button variant={'destructive'} onClick={() => handleDelete(task.id)}> Delete </Button>
        </div>
      </CardContent>
    </Card>
  )
}