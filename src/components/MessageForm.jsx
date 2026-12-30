import { useTranslation } from 'react-i18next'
import { Button, Group, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useQueryClient } from '@tanstack/react-query'
import { notifications } from '@mantine/notifications'
import useAuth from '../store/auth.js'
import { addMessage } from '../cache.js'
import request from '../api.js'
import filter from '../filter.js'

export default function MessageForm({ channelId }) {
  const { t } = useTranslation()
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
        body: { body: filter(body), channelId, username },
      })
      addMessage(client, message)
      form.reset()
    } catch (error) {
      if (error.status === 401) useAuth.getState().logOut()
      else notifications.show({ color: 'red', message: t('errors.network') })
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
        aria-label={t('messages.input')}
        placeholder={t('messages.placeholder')}
        autoFocus
        readOnly={form.submitting}
        {...form.getInputProps('body')}
      />
      <Button type="submit" loading={form.submitting} disabled={!form.values.body.trim()}>
        {t('actions.send')}
      </Button>
    </Group>
  )
}
