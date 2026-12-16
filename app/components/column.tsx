import { useState } from 'react';
import TaskInput from './taskInput'
import TaskList from './taskList'
import { ColumnData, Priority } from '../types';
import { OVERDUE_ID } from '../../utils/buildWeeks';

type ColumnProps = {
    column: ColumnData;
    onAdd: (colId: string, label: string, priority: Priority) => void;
    onToggle: (taskId: string) => void;
    onDelete: (taskId: string) => void;
    columns: ColumnData[];
    onAddSubtasks: (parentTaskId: string, subtaskLabels: string[]) => void;
    onPriority: (taskId: string, priority: Priority) => void;



}


function Column({ column, onAdd, onToggle, onDelete, columns, onAddSubtasks, onPriority }: ColumnProps) {
    const doneCount = column.tasks.filter(t => t.done).length;
    const PRIORITY_LIST = [{ value: 'all', label: 'All' }, { value: 'high', label: 'High' }, { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' }]
    const [selectedPriority, setSelectedPriority] = useState('all');
    const filteredTasks = selectedPriority === 'all' ? column.tasks : column.tasks.filter(task => task.priority === selectedPriority);

    return (
        <div className={`column col-sm-12 ${column.isWeekend ? 'column-weekend' : ''} ${column.id === OVERDUE_ID ? 'column-overdue' : ''}`}>
            <div className="col-header">
                <div>
                    <h2 className="col-label">{column.label}</h2>
                    <span className="col-date">{column.date}</span>
                </div>

                <div>
                    {column.tasks.length > 0 && (
                        <span className="col-count">{doneCount}/{column.tasks.length}</span>
                    )}
                    <select id="priority-dropdown" onChange={(e) => setSelectedPriority(e.target.value)} className='priority-filter'>
                        {PRIORITY_LIST.map((p) =>
                            <option value={p.value} key={p.value} >{p.label}</option>)}

                    </select>
                </div>

            </div>

            {column.id !== OVERDUE_ID && <TaskInput colId={column.id} onAdd={onAdd} columns={columns} />}


            <TaskList
                colId={column.id}
                tasks={column.tasks}
                onToggle={onToggle}
                onDelete={onDelete}
                onAddSubtasks={onAddSubtasks}
                onPriority={onPriority}
                filteredTasks={filteredTasks}
            />



        </div>
    )
}

export default Column
