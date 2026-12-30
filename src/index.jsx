import { createRoot } from 'react-dom/client'
import { io } from 'socket.io-client'
import init from './init.jsx'

const start = async () => {
  const dsn = import.meta.env.VITE_SENTRY_DSN
  const options = {}
  if (dsn) {
    const sentry = await import('@sentry/react')
    sentry.init({ dsn, environment: import.meta.env.MODE })
    options.onUncaughtError = sentry.reactErrorHandler()
  }

  const socket = io()
  const app = await init(socket)
  createRoot(document.querySelector('#chat'), options).render(app)
}

start()
