import { ActionIcon, Button, Flex, Group, Menu, Stack, Title } from '@mantine/core'
import useUi from '../store/ui.js'
import ChannelModal from './ChannelModal.jsx'

function ChannelMenu({ id }) {
  const openModal = useUi((state) => state.openModal)
  return (
    <Menu position="bottom-start" withinPortal>
      <Menu.Target>
        <ActionIcon variant="subtle" aria-label="Управление каналом" size="lg">
          ▾
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={() => openModal('remove', id)}>Удалить</Menu.Item>
        <Menu.Item onClick={() => openModal('rename', id)}>Переименовать</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}

export default function Channels({ channels, currentId }) {
  const { selectChannel, modal, openModal } = useUi()
  return (
    <Stack
      component="aside"
      bg="gray.0"
      w={{ base: '35%', sm: '24%' }}
      p={{ base: 'xs', sm: 'md' }}
      gap="xs"
      h="100%"
      style={{ overflowY: 'auto' }}
    >
      <Group justify="space-between" wrap="nowrap" gap={2}>
        <Title order={2} size="h4">Каналы</Title>
        <ActionIcon variant="subtle" aria-label="+" size="lg" onClick={() => openModal('add')}>
          +
        </ActionIcon>
      </Group>
      {channels.map(({ id, name, removable }) => (
        <Flex key={id} align="center">
          <Button
            flex={1}
            miw={0}
            variant={id === currentId ? 'filled' : 'subtle'}
            justify="start"
            onClick={() => selectChannel(id)}
            title={name}
          >
            # {name}
          </Button>
          {removable && <ChannelMenu id={id} />}
        </Flex>
      ))}
      {modal && <ChannelModal channels={channels} modal={modal} />}
    </Stack>
  )
}
