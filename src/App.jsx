//npm install react-router-dom
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Producto from './components/producto'
import Navbar from './components/navbar'
import Formulario from './components/formulario'
import Perfil from './components/perfil'

function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Perfil />} />
        <Route path="/producto" element={<Producto />} />
        <Route path="/contacto" element={<Formulario />} />
        <Route path="/perfil" element={<Perfil />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
