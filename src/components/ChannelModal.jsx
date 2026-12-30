import { useTranslation } from 'react-i18next'
import { Button, Group, Modal, Text, TextInput } from '@mantine/core'
import { hasLength, useForm } from '@mantine/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { notifications } from '@mantine/notifications'
import request from '../api.js'
import filter from '../filter.js'
import { removeChannel, saveChannel } from '../cache.js'
import useUi from '../store/ui.js'
import useAuth from '../store/auth.js'

const actions = {
  add: { title: 'channels.add', method: 'POST', success: 'channels.added' },
  rename: { title: 'channels.rename', method: 'PATCH', success: 'channels.renamed' },
  remove: { title: 'channels.remove', method: 'DELETE', success: 'channels.removed' },
}

export default function ChannelModal({ channels, modal }) {
  const { t } = useTranslation()
  const { type, channelId } = modal
  const { title, method, success } = actions[type]
  const removing = type === 'remove'
  const channel = channels.find(({ id }) => id === channelId)
  const { closeModal, selectChannel } = useUi()
  const token = useAuth((state) => state.user.token)
  const client = useQueryClient()

  const form = useForm({
    initialValues: { name: channel?.name ?? '' },
    validate: {
      name: (value) => {
        if (removing) return null
        const name = filter(value.trim())
        const error = hasLength({ min: 3, max: 20 }, t('errors.length'))(name)
        if (error) return error
        const taken = channels.some((item) => item.id !== channelId && item.name === name)
        return taken ? t('errors.unique') : null
      },
    },
  })
  const mutation = useMutation({
    mutationFn: ({ name }) => request(type === 'add' ? '/channels' : `/channels/${channelId}`, {
      token,
      method,
      body: removing ? undefined : { name: filter(name.trim()) },
    }),
    onSuccess: (data) => {
      if (removing) removeChannel(client, data)
      else saveChannel(client, data)
      if (type === 'add') selectChannel(data.id)
      notifications.show({ color: 'green', message: t(success) })
      closeModal()
    },
  })

  return (
    <Modal
      opened
      centered
      title={t(title)}
      onClose={closeModal}
      closeButtonProps={{ 'aria-label': t('actions.close') }}
    >
      <form onSubmit={form.onSubmit((values) => mutation.mutate(values))}>
        {removing ? <Text>{t('channels.confirm')}</Text> : (
          <TextInput
            label={t('channels.name')}
            name="name"
            data-autofocus
            onFocus={(event) => event.currentTarget.select()}
            readOnly={mutation.isPending}
            {...form.getInputProps('name')}
          />
        )}
        <Group justify="end" mt="md">
          <Button variant="default" onClick={closeModal} disabled={mutation.isPending}>
            {t('actions.cancel')}
          </Button>
          <Button type="submit" color={removing ? 'red' : 'blue'} loading={mutation.isPending}>
            {removing ? t('actions.remove') : t('actions.send')}
          </Button>
        </Group>
      </form>
    </Modal>
  )
}
