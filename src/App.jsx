import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Dash from './assets/Dashboard/Dash.jsx'
import { MyContext } from './assets/context/MyContext'
import Home from './assets/Home/Home';



function App() {

  const [data,setData]=useState([]);
  return (
    <MyContext.Provider value={data}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dash />} />
      </Routes>
    </MyContext.Provider>
  )
}

export default App
