export interface TaskCardProps {
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate?: string;
  onPress : ()=>void;
}
