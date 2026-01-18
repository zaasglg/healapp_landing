import { Routes, Route } from 'react-router-dom'
import { LandingPage } from '@/pages'

function App() {
  return (
    <Routes>
      {/* Главная страница - лендинг */}
      <Route path="/" element={<LandingPage />} />
      {/* Все остальные пути перенаправляем на главную */}
      <Route path="*" element={<LandingPage />} />
    </Routes>
  )
}

export default App
