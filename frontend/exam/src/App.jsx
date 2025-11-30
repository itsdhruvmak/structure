import './App.css'
import { Routes, Route } from 'react-router-dom'
import AuthScreens from './pages/AuthScreens'

function App() {

  return (
    <Routes>
      <Route path="/" element={<AuthScreens />} />
    </Routes>
  )
}

export default App
