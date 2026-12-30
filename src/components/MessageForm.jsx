import { Button, Group, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useQueryClient } from '@tanstack/react-query'
import useAuth from '../store/auth.js'
import { addMessage } from '../cache.js'
import request from '../api.js'

export default function MessageForm({ channelId }) {
  const { username, token } = useAuth((state) => state.user)
  const client = useQueryClient()
  const form = useForm({ initialValues: { body: '' } })

  const send = async ({ body }, event) => {
    if (!body.trim() || form.submitting) return
    const input = event.target.elements.namedItem('body')
    try {
      const message = await request('/messages', {
        method: 'POST',
        token,
        body: { body, channelId, username },
      })
      addMessage(client, message)
      form.reset()
    } catch {
      form.setFieldError('body', 'Ошибка сети')
    } finally {
      input.focus()
    }
  }

  return (
    <Group component="form" onSubmit={form.onSubmit(send)} p="md" gap="sm" wrap="nowrap">
      <TextInput
        name="body"
        flex={1}
        miw={0}
        aria-label="Новое сообщение"
        placeholder="Введите сообщение..."
        autoFocus
        readOnly={form.submitting}
        {...form.getInputProps('body')}
      />
      <Button type="submit" loading={form.submitting} disabled={!form.values.body.trim()}>
        Отправить
      </Button>
    </Group>
  )
}
