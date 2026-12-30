export const addMessage = (client, message) => {
  client.setQueryData(['messages'], (messages = []) => {
    if (messages.some(({ id }) => id === message.id)) return messages
    return [...messages, message]
  })
}
