import React from 'react'
import Home from './components/pages/Home'
import Register from './components/pages/Register'
import Login from './components/pages/Login'
import Notfound from './components/pages/Notfound'
import Dashboard from './components/pages/Dashboard'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

export default function App() {
  return (
     <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='*' element={<Notfound/>}/>
        <Route path='/Dashboard' element={<Dashboard/>}/>

      </Routes>
     </Router>
  )
}
