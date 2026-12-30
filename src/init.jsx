import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import { Notifications, createNotificationsStore, notifications } from '@mantine/notifications'
import { MantineProvider } from '@mantine/core'
import { BrowserRouter } from 'react-router-dom'
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import ru from './locales/ru.js'
import App from './components/App.jsx'
import { addMessage, removeChannel, saveChannel } from './cache.js'
import createAuth from './store/auth.js'
import createUi from './store/ui.js'
import { StoresContext } from './store/index.js'

export default async function init(socket) {
  const auth = createAuth()
  const ui = createUi()
  const alerts = createNotificationsStore()
  const i18n = i18next.createInstance()
  await i18n.use(initReactI18next).init({ lng: 'ru', resources: { ru } })
  const notify = (message, color) => notifications.show({ message, color }, alerts)
  const networkError = () => notifications.show({
    id: 'network',
    color: 'red',
    message: i18n.t('errors.network'),
  }, alerts)
  const handleError = (error) => {
    if (error.status === 401) {
      auth.getState().logOut()
      return
    }
    networkError()
  }
  const client = new QueryClient({
    queryCache: new QueryCache({ onError: handleError }),
    defaultOptions: { queries: { retry: false }, mutations: { onError: handleError } },
  })
  auth.subscribe(({ user }) => {
    if (user) return
    client.clear()
    ui.setState(ui.getInitialState())
  })
  socket.on('newMessage', (message) => addMessage(client, message))
  socket.on('newChannel', (channel) => saveChannel(client, channel))
  socket.on('renameChannel', (channel) => saveChannel(client, channel))
  socket.on('removeChannel', (channel) => removeChannel(client, channel, ui.getState().removeChannel))
  socket.on('connect', () => client.invalidateQueries())
  socket.on('connect_error', networkError)
  socket.on('disconnect', networkError)
  return (
    <I18nextProvider i18n={i18n}>
      <MantineProvider>
        <Notifications store={alerts} position="top-right" />
        <QueryClientProvider client={client}>
          <StoresContext.Provider value={{ auth, ui, notify }}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </StoresContext.Provider>
        </QueryClientProvider>
      </MantineProvider>
    </I18nextProvider>
  )
}
