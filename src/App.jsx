import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PublicationPage from './pages/PublicationPage'

function App() {
  const path = window.location.pathname

  return (
    <Layout>
      {path === '/publication' ? <PublicationPage /> : <HomePage />}
    </Layout>
  )
}

export default App
