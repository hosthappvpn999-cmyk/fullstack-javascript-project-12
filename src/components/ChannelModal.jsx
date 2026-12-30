import { Button, Group, Modal, Text, TextInput } from '@mantine/core'
import { hasLength, useForm } from '@mantine/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import request from '../api.js'
import { removeChannel, saveChannel } from '../cache.js'
import useUi from '../store/ui.js'
import useAuth from '../store/auth.js'

const actions = {
  add: { title: 'Добавить канал', method: 'POST' },
  rename: { title: 'Переименовать канал', method: 'PATCH' },
  remove: { title: 'Удалить канал', method: 'DELETE' },
}

export default function ChannelModal({ channels, modal }) {
  const { type, channelId } = modal
  const { title, method } = actions[type]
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
        const name = value.trim()
        const error = hasLength({ min: 3, max: 20 }, 'От 3 до 20 символов')(name)
        if (error) return error
        const taken = channels.some((item) => item.id !== channelId && item.name === name)
        return taken ? 'Должно быть уникальным' : null
      },
    },
  })
  const mutation = useMutation({
    mutationFn: ({ name }) => request(type === 'add' ? '/channels' : `/channels/${channelId}`, {
      token,
      method,
      body: removing ? undefined : { name: name.trim() },
    }),
    onSuccess: (data) => {
      if (removing) removeChannel(client, data)
      else saveChannel(client, data)
      if (type === 'add') selectChannel(data.id)
      closeModal()
    },
  })

  return (
    <Modal
      opened
      centered
      title={title}
      onClose={closeModal}
      closeButtonProps={{ 'aria-label': 'Закрыть' }}
    >
      <form onSubmit={form.onSubmit((values) => mutation.mutate(values))}>
        {removing ? <Text>Уверены?</Text> : (
          <TextInput
            label="Имя канала"
            name="name"
            data-autofocus
            onFocus={(event) => event.currentTarget.select()}
            readOnly={mutation.isPending}
            {...form.getInputProps('name')}
          />
        )}
        {mutation.isError && <Text c="red" role="alert">Ошибка сети</Text>}
        <Group justify="end" mt="md">
          <Button variant="default" onClick={closeModal} disabled={mutation.isPending}>
            Отменить
          </Button>
          <Button type="submit" color={removing ? 'red' : 'blue'} loading={mutation.isPending}>
            {removing ? 'Удалить' : 'Отправить'}
          </Button>
        </Group>
      </form>
    </Modal>
  )
}
