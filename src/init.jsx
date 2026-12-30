import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import { Notifications, notifications } from '@mantine/notifications'
import { MantineProvider } from '@mantine/core'
import { BrowserRouter } from 'react-router-dom'
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import ru from './locales/ru.js'
import App from './components/App.jsx'
import { addMessage, removeChannel, saveChannel } from './cache.js'
import useAuth from './store/auth.js'

export default async function init(socket) {
  const i18n = i18next.createInstance()
  await i18n.use(initReactI18next).init({ lng: 'ru', resources: { ru } })
  const networkError = () => notifications.show({
    id: 'network',
    color: 'red',
    message: i18n.t('errors.network'),
  })
  const handleError = (error) => {
    if (error.status === 401) {
      useAuth.getState().logOut()
      client.clear()
      return
    }
    networkError()
  }
  const client = new QueryClient({
    queryCache: new QueryCache({ onError: handleError }),
    defaultOptions: { queries: { retry: false }, mutations: { onError: handleError } },
  })
  socket.on('newMessage', (message) => addMessage(client, message))
  socket.on('newChannel', (channel) => saveChannel(client, channel))
  socket.on('renameChannel', (channel) => saveChannel(client, channel))
  socket.on('removeChannel', (channel) => removeChannel(client, channel))
  socket.on('connect', () => client.invalidateQueries())
  socket.on('connect_error', networkError)
  socket.on('disconnect', networkError)
  return (
    <I18nextProvider i18n={i18n}>
      <MantineProvider>
        <Notifications position="top-right" />
        <QueryClientProvider client={client}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </QueryClientProvider>
      </MantineProvider>
    </I18nextProvider>
  )
}
