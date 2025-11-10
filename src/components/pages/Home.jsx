import React from 'react'
import { Link } from 'react-router-dom'
export default function Home() {
  return (
    <div>
 <nav>
 <Link to="/Register" >register</Link>   
 <Link to="/Login" >login</Link>   
 {/* <Link to="/Register" >register</Link>    */}
 </nav>  
    </div>
  )
}
