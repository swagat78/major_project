import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import PredictPage from './pages/PredictPage'
import AnalysisPage from './pages/AnalysisPage'
import ParticlesBg from './components/ParticlesBg'

function App() {
  return (
    <>
      <ParticlesBg />
      <Navbar />
      <Routes>
        <Route path="/" element={<PredictPage />} />
        <Route path="/analysis" element={<AnalysisPage />} />
      </Routes>
    </>
  )
}

export default App
