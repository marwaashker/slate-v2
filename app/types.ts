export type Priority = 'low' | 'medium' | 'high';

export type Task = {
    id: string;
    label: string;
    done: boolean;
    priority: Priority
};
export type ColumnData = {
    id: string;
    label: string;
    date: string;
    isWeekend: boolean;
    tasks: Task[];
}
export type ChatMessages = {
    id: number;
    role: "assistant" | "user";
    text: string
}
export type ParsedTask ={
    label: string;
    priority: Priority;
    day: string;
}