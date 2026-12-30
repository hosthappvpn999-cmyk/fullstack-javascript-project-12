import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './components/App.jsx'
import { addMessage, removeChannel, saveChannel } from './cache.js'

export default async function init(socket) {
  const client = new QueryClient()
  socket.on('newMessage', (message) => addMessage(client, message))
  socket.on('newChannel', (channel) => saveChannel(client, channel))
  socket.on('renameChannel', (channel) => saveChannel(client, channel))
  socket.on('removeChannel', (channel) => removeChannel(client, channel))
  socket.on('connect', () => client.invalidateQueries())
  return (
    <MantineProvider>
      <QueryClientProvider client={client}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </MantineProvider>
  )
}
