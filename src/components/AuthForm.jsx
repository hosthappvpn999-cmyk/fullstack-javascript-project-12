import { Anchor, Button, Paper, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core'
import { hasLength, matchesField, useForm } from '@mantine/form'
import { Link, useNavigate } from 'react-router-dom'
import request from '../api.js'
import useAuth from '../store/auth.js'

export default function AuthForm({ signup = false }) {
  const navigate = useNavigate()
  const logIn = useAuth((state) => state.logIn)
  const form = useForm({
    initialValues: { username: '', password: '', confirmation: '' },
    validate: signup ? {
      username: hasLength({ min: 3, max: 20 }, 'От 3 до 20 символов'),
      password: hasLength({ min: 6 }, 'Не менее 6 символов'),
      confirmation: matchesField('password', 'Пароли должны совпадать'),
    } : {},
    transformValues: ({ username, password }) => ({ username, password }),
  })

  const submit = async (values) => {
    try {
      const user = await request(signup ? '/signup' : '/login', { method: 'POST', body: values })
      logIn(user)
      navigate('/')
    } catch (error) {
      if (error.status === 409) {
        form.setFieldError('username', 'Такой пользователь уже существует')
      } else {
        form.setFieldError('password', error.status === 401
          ? 'Неверные имя пользователя или пароль'
          : 'Ошибка сети')
      }
    }
  }

  return (
    <Paper withBorder shadow="sm" p="xl" w="100%" maw={420} m="auto">
      <form onSubmit={form.onSubmit(submit)}>
        <Stack>
          <Title order={1} ta="center">{signup ? 'Регистрация' : 'Войти'}</Title>
          <TextInput
            label={signup ? 'Имя пользователя' : 'Ваш ник'}
            name="username"
            autoComplete="username"
            autoFocus
            required
            {...form.getInputProps('username')}
          />
          <PasswordInput
            label="Пароль"
            name="password"
            autoComplete={signup ? 'new-password' : 'current-password'}
            required
            {...form.getInputProps('password')}
          />
          {signup && (
            <PasswordInput
              label="Подтвердите пароль"
              name="confirmation"
              autoComplete="new-password"
              required
              {...form.getInputProps('confirmation')}
            />
          )}
          <Button type="submit" loading={form.submitting}>
            {signup ? 'Зарегистрироваться' : 'Войти'}
          </Button>
        </Stack>
      </form>
      {!signup && (
        <Text ta="center" mt="lg" size="sm">
          Нет аккаунта? <Anchor component={Link} to="/signup" size="sm">Регистрация</Anchor>
        </Text>
      )}
    </Paper>
  )
}
