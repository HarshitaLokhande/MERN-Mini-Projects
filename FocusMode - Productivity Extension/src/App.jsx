import { useState } from 'react'
import {images} from "./db/images.js";
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const index = Math.floor(Math.random() * images.length);
  const bgImage = images[index].image;

  return (
    <div className="App" style={{backgroundImage: `URL("${bgImage}")`}}>
      <h1>Browser Extension</h1>
    </div>
  )
}

export default App
