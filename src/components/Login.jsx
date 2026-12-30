import { Button, Paper, PasswordInput, Stack, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useNavigate } from 'react-router-dom'
import request from '../api.js'
import useAuth from '../store/auth.js'

export default function Login() {
  const navigate = useNavigate()
  const logIn = useAuth((state) => state.logIn)
  const form = useForm({ initialValues: { username: '', password: '' } })

  const submit = async (values) => {
    try {
      const user = await request('/login', { method: 'POST', body: values })
      logIn(user)
      navigate('/')
    } catch (error) {
      form.setFieldError('password', error.status === 401
        ? 'Неверные имя пользователя или пароль'
        : 'Ошибка сети')
    }
  }

  return (
    <Paper withBorder shadow="sm" p="xl" w="100%" maw={420} m="auto">
      <form onSubmit={form.onSubmit(submit)}>
        <Stack>
          <Title order={1} ta="center">Войти</Title>
          <TextInput
            label="Ваш ник"
            name="username"
            autoComplete="username"
            autoFocus
            required
            {...form.getInputProps('username')}
          />
          <PasswordInput
            label="Пароль"
            name="password"
            autoComplete="current-password"
            required
            {...form.getInputProps('password')}
          />
          <Button type="submit" loading={form.submitting}>Войти</Button>
        </Stack>
      </form>
    </Paper>
  )
}
