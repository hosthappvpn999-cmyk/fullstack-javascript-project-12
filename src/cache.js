import useUi from './store/ui.js'

export const addMessage = (client, message) => {
  client.setQueryData(['messages'], (messages = []) => {
    if (messages.some(({ id }) => id === message.id)) return messages
    return [...messages, message]
  })
}

export const saveChannel = (client, channel) => {
  client.setQueryData(['channels'], (channels = []) => {
    if (!channels.some(({ id }) => id === channel.id)) return [...channels, channel]
    return channels.map((item) => item.id === channel.id ? channel : item)
  })
}

export const removeChannel = (client, { id }) => {
  client.setQueryData(['channels'], (channels) => channels?.filter((item) => item.id !== id))
  client.setQueryData(['messages'], (messages) => messages?.filter((post) => post.channelId !== id))
  useUi.getState().removeChannel(id)
}
