import Column from './column';
import type { ColumnData, Task, Priority } from '../types';
import { OVERDUE_ID } from '../../utils/buildWeeks';

type BoardProps = {
    columns: ColumnData[];
    todayTasks: Task[];
    onAdd: (colId: string, label: string, priority?: Priority) => void;
    onToggle: (taskId: string) => void;
    onDelete: (taskId: string) => void;
    onAddSubtasks: (parentTaskId: string, subtaskLabels: string[]) => void;
    onPriority: (taskId: string, priority: Priority) => void;
};

function Board({ columns, onAdd, onToggle, onDelete, todayTasks,onAddSubtasks ,onPriority }: BoardProps) {
    // the Overdue column only appears when something is in it
    const visibleColumns = columns.filter(col => col.id !== OVERDUE_ID || col.tasks.length > 0);

    return (
        <div className="board-scroll-wrap">
            <div className="board">

                {visibleColumns.map(col => (
                    <Column
                        key={col.id}
                        column={col}
                        onAdd={onAdd}
                        onToggle={onToggle}
                        onDelete={onDelete}
                        columns={columns}
                        onAddSubtasks={onAddSubtasks}
                        onPriority={onPriority}
                    />
                ))}
            </div>
        </div>
    )
}

export default Board