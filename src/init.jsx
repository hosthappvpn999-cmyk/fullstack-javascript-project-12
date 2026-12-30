import App from './components/App.jsx'

export default async function init(socket) {
  return <App socket={socket} />
}
