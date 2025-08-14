export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  tags: string[];
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}
