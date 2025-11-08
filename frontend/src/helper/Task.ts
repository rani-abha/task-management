import { useForm } from 'react-hook-form'
import { useState,useEffect } from 'react'
import { TaskAPI } from '../services/api'
import type { ITask } from '../services/interfaces'

interface CreateTaskInput {
  title: string
  description?: string
  dueDate?: string
  status?: 'pending' | 'in-progress' | 'completed'
}

export function useCreateTask() {
  const [serverError, setServerError] = useState<string | null>(null)
  const [createdTask, setCreatedTask] = useState<ITask | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<CreateTaskInput>()

  const onSubmit = handleSubmit(async (values) => {
    try {
      setServerError(null)
      const newTask = await TaskAPI.createTask(values)
      setCreatedTask(newTask)
      reset()
    } catch (err: any) {
      const msg = err?.response?.data?.error || 'Failed to create task'
      setServerError(msg)
    }
  })

  return {
    register,
    onSubmit,
    errors,
    isSubmitting,
    serverError,
    createdTask
  }
}


export function useGetTasks() {
  const [tasks, setTasks] = useState<ITask[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setError(null)
        const data = await TaskAPI.getTasks()
        setTasks(data)
      } catch (err: any) {
        const msg = err?.response?.data?.error || 'Failed to fetch tasks'
        setError(msg)
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  return { tasks, loading, error, setTasks }
}


interface UpdateTaskInput {
    title?: string
    description?: string
    dueDate?: string
    status?: 'pending' | 'in-progress' | 'completed'
  }
  
  export function useUpdateTask(taskId: string) {
    const [serverError, setServerError] = useState<string | null>(null)
    const [updatedTask, setUpdatedTask] = useState<ITask | null>(null)
  
    const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting }
    } = useForm<UpdateTaskInput>()
  
    const onSubmit = handleSubmit(async (values) => {
      try {
        setServerError(null)
        const data = await TaskAPI.updateTask(taskId, values)
        setUpdatedTask(data)
      } catch (err: any) {
        const msg = err?.response?.data?.error || 'Failed to update task'
        setServerError(msg)
      }
    })
  
    return {
      register,
      onSubmit,
      errors,
      isSubmitting,
      serverError,
      updatedTask
    }
  }

  export function useDeleteTask() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [message, setMessage] = useState<string | null>(null)
  
    const deleteTask = async (id: string) => {
      try {
        setLoading(true)
        setError(null)
        const res = await TaskAPI.deleteTask(id)
        setMessage(res.message)
      } catch (err: any) {
        const msg = err?.response?.data?.error || 'Failed to delete task'
        setError(msg)
      } finally {
        setLoading(false)
      }
    }
  
    return { deleteTask, loading, error, message }
  }