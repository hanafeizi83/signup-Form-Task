import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Header from './components/Header'
import DarkModeProvider from './context/DarkModeProvider'

function App() {
  return (
    <>
      <DarkModeProvider>
        <Header />
        <Routes>
          <Route path='/' element={<Navigate to='signin' />} />
          <Route path='/signin' element={<Signin />} />
          <Route path='/signup' element={<Signup />} />
        </Routes>
      </DarkModeProvider>

    </>
  )
}

export default App
