import { useState } from 'react'
import {images} from "./db/images.js";
import {Home} from "./Pages/Home/Home.jsx";
import { useBrowser } from './context/browser-context.jsx';
import { Task } from './Pages/Task/Task.jsx';
import { useEffect } from 'react';
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const index = Math.floor(Math.random() * images.length);
  const bgImage = images[index].image;
  const {name,browserDispatch} = useBrowser();
  useEffect(() => {
    const userName = localStorage.getItem("name");
    browserDispatch({
      type: "NAME",
      payload: userName
    })
  } , [])
  return (
    <div className="app" style={{backgroundImage: `URL("${bgImage}")`}}>
      {name ?   <Task /> : <Home />}
    </div>
  )
}

export default App
