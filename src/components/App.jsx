import { useAuth } from '../store/index.js'
import { useTranslation } from 'react-i18next'
import { Anchor, Button, Container, Flex, Group, Paper, Title } from '@mantine/core'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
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
  const user = useAuth((state) => state.user)
  const logOut = useAuth((state) => state.logOut)
  const authenticated = Boolean(user?.token)

  return (
    <Flex direction="column" h="100dvh" bg="gray.0">
      <Paper component="header" radius={0} shadow="sm" py="sm">
        <Container size="xl">
          <Group justify="space-between">
            <Anchor component={Link} to="/" c="dark" size="xl" fw={600} underline="never">
              {t('brand')}
            </Anchor>
            {authenticated && <Button variant="outline" onClick={logOut}>{t('logout')}</Button>}
          </Group>
        </Container>
      </Paper>
      <Flex component="main" flex={1} mih={0} p="md">
        <Routes>
          <Route path="/" element={authenticated ? <Chat /> : <Navigate to="/login" replace />} />
          <Route path="/login" element={authenticated ? <Navigate to="/" replace /> : <AuthForm key="login" />} />
          <Route path="/signup" element={authenticated ? <Navigate to="/" replace /> : <AuthForm key="signup" signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Flex>
    </Flex>
  )
}
