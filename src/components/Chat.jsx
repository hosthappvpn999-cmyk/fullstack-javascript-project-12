import { useTranslation } from 'react-i18next'
import { useEffect, useRef } from 'react'
import { Box, Flex, Loader, Paper, Text } from '@mantine/core'
import Channels from './Channels.jsx'
import MessageForm from './MessageForm.jsx'
import { useQuery } from '@tanstack/react-query'
import request from '../api.js'
import useAuth from '../store/auth.js'
import useUi from '../store/ui.js'

function useChatData(resource) {
  const token = useAuth((state) => state.user?.token)
  return useQuery({
    queryKey: [resource],
    queryFn: () => request(`/${resource}`, { token }),
  })
}

function Messages({ posts }) {
  const list = useRef(null)
  useEffect(() => {
    list.current.scrollTop = list.current.scrollHeight
  }, [posts.length])

  return (
    <Box ref={list} flex={1} p="md" style={{ overflowY: 'auto' }}>
      {posts.map((post) => (
        <Text key={post.id} style={{ overflowWrap: 'anywhere' }}>
          <b>{post.username}</b>: {post.body}
        </Text>
      ))}
    </Box>
  )
}

export default function Chat() {
  const { t } = useTranslation()
  const channels = useChatData('channels')
  const messages = useChatData('messages')
  const channelId = useUi((state) => state.channelId)

  if (channels.isError || messages.isError) return <Text m="auto">{t('errors.network')}</Text>
  if (channels.isPending || messages.isPending) return <Loader m="auto" />

  const current = channels.data.find((channel) => channel.id === channelId)
    ?? channels.data.find((channel) => channel.name === 'general')
  const posts = messages.data.filter((message) => message.channelId === current.id)

  return (
    <Paper withBorder shadow="sm" w="100%" maw={1320} mx="auto">
      <Flex h="100%">
        <Channels channels={channels.data} currentId={current.id} />
        <Flex direction="column" flex={1} miw={0}>
          <Paper bg="gray.0" p="md" shadow="xs">
            <Text fw={700}># {current.name}</Text>
            <Text size="sm" c="dimmed">{t('messages.count', { count: posts.length })}</Text>
          </Paper>
          <Messages key={current.id} posts={posts} />
          <MessageForm key={current.id} channelId={current.id} />
        </Flex>
      </Flex>
    </Paper>
  )
}
