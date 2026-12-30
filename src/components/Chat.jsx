import { Box, Button, Flex, Group, Loader, Paper, Stack, Text, TextInput, Title } from '@mantine/core'
import { useQuery } from '@tanstack/react-query'
import request from '../api.js'
import useAuth from '../store/auth.js'
import useUi from '../store/ui.js'

function useChatData(resource) {
  const token = useAuth((state) => state.user.token)
  return useQuery({
    queryKey: [resource],
    queryFn: () => request(`/${resource}`, { token }),
  })
}

export default function Chat() {
  const channels = useChatData('channels')
  const messages = useChatData('messages')
  const channelId = useUi((state) => state.channelId)

  if (channels.isError || messages.isError) return <Text m="auto">Ошибка сети</Text>
  if (channels.isPending || messages.isPending) return <Loader m="auto" />

  const current = channels.data.find((channel) => channel.id === channelId) ?? channels.data[0]
  const posts = messages.data.filter((message) => message.channelId === current.id)

  return (
    <Paper withBorder shadow="sm" w="100%" maw={1320} mx="auto">
      <Flex h="100%">
        <Stack component="aside" bg="gray.0" w={{ base: '35%', sm: '24%' }} p="md" gap="xs" h="100%" style={{ overflowY: 'auto' }}>
          <Title order={2} size="h4">Каналы</Title>
          {channels.data.map((channel) => (
            <Button key={channel.id} variant={channel.id === current.id ? 'filled' : 'subtle'} justify="start">
              # {channel.name}
            </Button>
          ))}
        </Stack>
        <Flex direction="column" flex={1} miw={0}>
          <Paper bg="gray.0" p="md" shadow="xs">
            <Text fw={700}># {current.name}</Text>
            <Text size="sm" c="dimmed">{posts.length} сообщений</Text>
          </Paper>
          <Box flex={1} p="md" style={{ overflowY: 'auto' }}>
            {posts.map((post) => (
              <Text key={post.id} style={{ overflowWrap: 'anywhere' }}>
                <b>{post.username}</b>: {post.body}
              </Text>
            ))}
          </Box>
          <Group p="md">
            <TextInput flex={1} aria-label="Новое сообщение" placeholder="Введите сообщение..." />
            <Button>Отправить</Button>
          </Group>
        </Flex>
      </Flex>
    </Paper>
  )
}
