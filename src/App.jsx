import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Click from './Clock'


function App() {
  const [count, setCount] = useState(0)
  const [color,setColor]=useState('');

  return (
    <>
   <select onChange={(Event)=>setColor(Event.target.value)} >
      <option value={"green"}>Green</option>
      <option value={"red"}>Red</option>
   </select>
      <Click color={color} />
      
    </>
  )
}

export default App
