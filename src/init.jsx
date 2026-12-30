import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import ru from './locales/ru.js'
import App from './components/App.jsx'
import { addMessage, removeChannel, saveChannel } from './cache.js'

export default async function init(socket) {
  const i18n = i18next.createInstance()
  await i18n.use(initReactI18next).init({ lng: 'ru', resources: { ru } })
  const client = new QueryClient()
  socket.on('newMessage', (message) => addMessage(client, message))
  socket.on('newChannel', (channel) => saveChannel(client, channel))
  socket.on('renameChannel', (channel) => saveChannel(client, channel))
  socket.on('removeChannel', (channel) => removeChannel(client, channel))
  socket.on('connect', () => client.invalidateQueries())
  return (
    <I18nextProvider i18n={i18n}>
      <MantineProvider>
        <QueryClientProvider client={client}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </QueryClientProvider>
      </MantineProvider>
    </I18nextProvider>
  )
}
