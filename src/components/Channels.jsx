import { useUi } from '../store/index.js'
import { useTranslation } from 'react-i18next'
import { ActionIcon, Button, Flex, Group, Menu, Stack, Title } from '@mantine/core'
import ChannelModal from './ChannelModal.jsx'

function ChannelMenu({ id }) {
  const { t } = useTranslation()
  const openModal = useUi((state) => state.openModal)
  return (
    <Menu position="bottom-start" withinPortal>
      <Menu.Target>
        <ActionIcon variant="subtle" aria-label={t('channels.manage')} size="lg">
          ▾
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={() => openModal('remove', id)}>{t('actions.remove')}</Menu.Item>
        <Menu.Item onClick={() => openModal('rename', id)}>{t('actions.rename')}</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}

export default function Channels({ channels, currentId }) {
  const { t } = useTranslation()
  const { selectChannel, modal, openModal } = useUi()
  return (
    <Stack
      component="aside"
      bg="gray.0"
      w={{ base: '38%', sm: '24%' }}
      p={{ base: 'xs', sm: 'md' }}
      gap="xs"
      h="100%"
      style={{ overflowY: 'auto' }}
    >
      <Group justify="space-between" gap={2}>
        <Title order={2} size="h4">{t('channels.title')}</Title>
        <ActionIcon variant="subtle" aria-label="+" size="lg" onClick={() => openModal('add')}>
          +
        </ActionIcon>
      </Group>
      {channels.map(({ id, name, removable }) => (
        <Flex key={id} align="center" style={{ flexShrink: 0 }}>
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
