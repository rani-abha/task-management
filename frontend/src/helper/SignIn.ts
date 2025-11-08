import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { AuthAPI } from '../services/api'
import type { IUser } from '../services/interfaces'

interface SignInForm {
  email: string
  password: string
}

interface SignInResult {
  user: IUser
  token: string
}

export function useSignIn() {
  const [serverError, setServerError] = useState<string | null>(null)
  const [user, setUser] = useState<IUser | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<SignInForm>()

  const onSubmit = handleSubmit(async (values) => {
    try {
      setServerError(null)
      const res = await AuthAPI.signIn(values.email, values.password)
      setUser(res.user)
      reset()
    } catch (err: any) {
      const msg = err?.response?.data?.error || 'Invalid credentials'
      setServerError(msg)
    }
  })

  return {
    register,
    onSubmit,
    errors,
    isSubmitting,
    serverError,
    user
  }
}
