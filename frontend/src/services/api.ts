import axios from 'axios'
import {ITask, IUser} from "./interfaces";

const API_ENDPOINT ="http://localhost:8070/api/"

export const API = (path: string): string => `${API_ENDPOINT}${path}`

axios.defaults.headers['Accept'] = 'application/json'
axios.defaults.headers['Content-Type'] = 'application/json'

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const AuthAPI = {
  async signUp(name: string, email: string, password: string) {
    const { data } = await axios.post(API('auth/signup'), { name, email, password })
    if (data.token) localStorage.setItem('token', data.token)
    return data as { user: IUser; token: string }
  },

  async signIn(email: string, password: string) {
    const { data } = await axios.post(API('auth/signin'), { email, password })
    if (data.token) localStorage.setItem('token', data.token)
    return data as { user: IUser; token: string }
  },

  logout() {
    localStorage.removeItem('token')
  },

  getToken(): string | null {
    return localStorage.getItem('token')
  },
}

export const TaskAPI = {
  async createTask(task: any) {
    const { data } = await axios.post(API('tasks'), task)
    return data as ITask
  },

  async getTasks() {
    const { data } = await axios.get(API('tasks'))
    return data as ITask[]
  },

  async getTaskById(id: string) {
    const { data } = await axios.get(API(`tasks/${id}`))
    return data as ITask
  },

  async updateTask(id: string, updates: Partial<ITask>) {
    const { data } = await axios.put(API(`tasks/${id}`), updates)
    return data as ITask
  },

  async deleteTask(id: string) {
    const { data } = await axios.delete(API(`tasks/${id}`))
    return data as { message: string }
  },
}