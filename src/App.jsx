import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Producto from './components/producto'
import Navbar from './components/navbar'
import Formulario from './components/formulario'
import Perfil from './components/perfil'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Perfil />
      <Producto />
      <Formulario />
    </>
  )
}

export default App
