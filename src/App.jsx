import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TicTacToe from './components/TicTacToe'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <TicTacToe/>
    </>
  )
}

export default App
