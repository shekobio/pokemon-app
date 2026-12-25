import PokemonApplication from "./PokemonApplication.jsx"
import { useState } from "react"
import "./App.css"


function App(){
  const [Started, setStarted ] = useState(false)
   
  function startApp(){
    setStarted(true)
    }

    if (Started){
       return <PokemonApplication/>   
    }
   
  
  return (

    <button onClick={startApp}>Start Pokemon App</button>


  )
}

export default App

