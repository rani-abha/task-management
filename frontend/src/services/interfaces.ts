export interface ITask  {
  userId: string
  title: string
  description?: string
  dueDate?: string
  status: 'pending' | 'in-progress' | 'completed'
}

export interface IUser {
     _id: string
    name: string
    email: string
    password: string
}