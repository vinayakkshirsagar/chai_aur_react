import { useState } from 'react'
import Card from './components/card'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-green-400 text-3xl font-bold underline p-4 rounded-xl'>Hello World!</h1>
      <Card userName="mahananda"/>
      <Card userName="Jalindar"/>
      <Card userName="narsale"/>
      <Card userName="mahananda1"/>
      <Card userName="mahananda2"/>
    </>
  )
}

export default App
