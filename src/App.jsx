import { BrowserRouter } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import './style/global.css'
import PlantBackground from './components/PlantBackground'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      <Header />
       <PlantBackground />
      <main>
        <AppRoutes />
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
