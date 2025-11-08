import { useForm } from 'react-hook-form';
import { useState } from 'react'
import { IUser } from '../services/interfaces';
import { AuthAPI } from '../services/api';

interface SignUpForm {
  name: string
  email: string
  password: string
}

export default function SignUp() {
  const [error, setError] = useState<string | null>(null)
  const [user, setUser] = useState<IUser | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<SignUpForm>()

  const onSubmit = handleSubmit(async (values) => {
    try {
      setError(null)
      const res = await AuthAPI.signUp(values.name, values.email, values.password)
      setUser(res.user)
      reset()
    } catch (err: any) {
      const msg = err?.response?.data?.error || 'Something went wrong'
      setError(msg)
    }
  })

  return {
    register,
    onSubmit,
    errors,
    isSubmitting,
    error,
    user
  }
}
