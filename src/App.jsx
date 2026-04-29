import { useState } from 'react'
import Dash from './assets/Dashboard/Dash.jsx'
import { MyContext } from './assets/context/MyContext'
import Home from './assets/Home/Home';



function App() {

  const [data,setData]=useState([]);
  return (
    <MyContext.Provider value={data}>
      {/* <Dash /> */}
      <Home/>
    </MyContext.Provider>
  )
}

export default App
