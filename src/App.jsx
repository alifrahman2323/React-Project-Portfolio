import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar.jsx'
import Home from './Pages/Home.jsx'

const App = () => {
  return (
   
<>
<Navbar />
<Routes>
  <Route path="/" element={<Home />} />

</Routes>

</>

  )
}

export default App