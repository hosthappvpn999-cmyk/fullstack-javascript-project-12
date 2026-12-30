import { useTranslation } from 'react-i18next'
import { Anchor, Button, Container, Flex, Group, Paper, Title } from '@mantine/core'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import useUi from '../store/ui.js'
import useAuth from '../store/auth.js'
import AuthForm from './AuthForm.jsx'
import Chat from './Chat.jsx'

function NotFound() {
  const { t } = useTranslation()
  return (
    <Flex direction="column" align="center" gap="sm" m="auto">
      <Title order={1} size="h2">{t('notFound')}</Title>
      <Anchor component={Link} to="/">{t('home')}</Anchor>
    </Flex>
  )
}

export default function App() {
  const { t } = useTranslation()
  const client = useQueryClient()
  const user = useAuth((state) => state.user)
  const logOut = useAuth((state) => state.logOut)
  const exit = () => {
    logOut()
    client.clear()
    useUi.getState().selectChannel(null)
  }
  const chat = user?.token ? <Chat /> : <Navigate to="/login" replace />

  return (
    <Flex direction="column" h="100dvh" bg="gray.0">
      <Paper component="header" radius={0} shadow="sm" py="sm">
        <Container size="xl">
          <Group justify="space-between">
            <Anchor component={Link} to="/" c="dark" size="xl" fw={600} underline="never">
              {t('brand')}
            </Anchor>
            {user && <Button variant="outline" onClick={exit}>{t('logout')}</Button>}
          </Group>
        </Container>
      </Paper>
      <Flex component="main" flex={1} mih={0} p="md">
        <Routes>
          <Route path="/" element={chat} />
          <Route path="/login" element={<AuthForm key="login" />} />
          <Route path="/signup" element={<AuthForm key="signup" signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Flex>
    </Flex>
  )
}
