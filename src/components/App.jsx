import { Anchor, Box, Container, Flex, Paper, Title } from '@mantine/core'
import { Link, Route, Routes } from 'react-router-dom'
import Login from './Login.jsx'

function NotFound() {
  return (
    <Flex direction="column" align="center" gap="sm">
      <Title order={1} size="h2">Страница не найдена</Title>
      <Anchor component={Link} to="/">На главную страницу</Anchor>
    </Flex>
  )
}

export default function App() {
  return (
    <Flex direction="column" h="100dvh" bg="gray.0">
      <Paper component="header" radius={0} shadow="sm" py="sm">
        <Container size="xl">
          <Anchor component={Link} to="/" c="dark" size="xl" fw={600} underline="never">
            Hexlet Chat
          </Anchor>
        </Container>
      </Paper>
      <Box component="main" flex={1} mih={0} display="grid" p="md">
        <Routes>
          <Route path="/" element={<Title order={1}>Чат</Title>} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
    </Flex>
  )
}
