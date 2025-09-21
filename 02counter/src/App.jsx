import { useState } from 'react';
import './App.css'

function App() {
  let [counter,setCounter] = useState(15)
  // let counter = 15;
  const addValue =()=>{
    counter = counter+1;
    setCounter(counter);
    console.log("value added" , counter);
  }

  const removeValue =()=>{
    counter=counter-1;
    setCounter(counter);
    console.log("value added" , counter);
  }

  return (
    <>
  <h1>React</h1>
  <h2>Counter value : {counter}</h2>
  <button onClick={addValue}>add Value</button><br/>
  <button onClick={removeValue}>remove Value</button>
    </>
  )
}

export default App
