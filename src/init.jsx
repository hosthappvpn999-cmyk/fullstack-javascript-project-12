import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './components/App.jsx'

export default async function init(socket) {
  const client = new QueryClient()
  return (
    <MantineProvider>
      <QueryClientProvider client={client}>
        <BrowserRouter>
          <App socket={socket} />
        </BrowserRouter>
      </QueryClientProvider>
    </MantineProvider>
  )
}
