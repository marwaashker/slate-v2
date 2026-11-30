export type Task = {
id : string;
label: string;
done: boolean;
priority: 'low' | 'medium' | 'high'
};
export type Column = {
    id: string;
    label: string;
    date: string;
    isWeekend: boolean;
    tasks: Task[];
}