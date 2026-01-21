import { Routes, Route } from 'react-router-dom'
import { LandingPage, PrivacyPolicyPage, UserAgreementPage } from '@/pages'

function App() {
  return (
    <Routes>
      {/* Главная страница - лендинг */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/user-agreement" element={<UserAgreementPage />} />
      {/* Все остальные пути перенаправляем на главную */}
      <Route path="*" element={<LandingPage />} />
    </Routes>
  )
}

export default App
