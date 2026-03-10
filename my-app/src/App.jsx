import { useState } from 'react'
import './App.css'
import Titulo from './components/Titulo'
import Mensagem from './components/Mensagem'
import Botao from './components/Botao'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Titulo/>
        <Mensagem/>
        <Botao/>
      </div>
      
    </>
  )
}

export default App
