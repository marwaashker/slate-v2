import TaskItem from "./taskItem";
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { Task, Priority } from '../types';

type TaskListProps = {
onDelete : (Taskid:string)=>void;
tasks: Task[];
onToggle : (Taskid:string)=>void;
colId : string;
onPriority : (taskId:string, priority: Priority)=>void;
onAddSubtasks : (parentTaskId:string, subtaskLabels:string[])=>void;
filteredTasks: Task[];


}

export default function TaskList({ onDelete, tasks, onToggle, colId, onPriority, onAddSubtasks ,filteredTasks}:TaskListProps) {
    const { setNodeRef, isOver } = useDroppable({ id: colId });

    return (
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
            <div
                ref={setNodeRef}
                style={{
                    background: isOver ? '#fcfbfd' : 'transparent',
                    minHeight: tasks.length ? 'auto' : '56px',
                    borderRadius: '8px',
                }}
            >

                {filteredTasks.length ? filteredTasks.map((item) =>
                    <ul key={item.id}>
                        <TaskItem item={item} onDelete={onDelete} onToggle={onToggle} onAddSubtasks={onAddSubtasks} onPriority={onPriority} />
                    </ul>
                ) : <div className="empty-state"><p className="empty-state">Drop task here</p></div>}
            </div>
        </SortableContext>

    )
}
