import { Button, Paper, PasswordInput, Stack, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'

export default function Login() {
  const form = useForm({ initialValues: { username: '', password: '' } })

  return (
    <Paper withBorder shadow="sm" p="xl" w="100%" maw={420} m="auto">
      <form onSubmit={form.onSubmit(() => {})}>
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
          <Button type="submit">Войти</Button>
        </Stack>
      </form>
    </Paper>
  )
}
