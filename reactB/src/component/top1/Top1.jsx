import React from 'react'
import './top1.css'
import ttr from '../../assets/logo.png'
import { Link } from 'react-router-dom'

function Top1() {
  return (
    <div className="top1">

      <nav className="nav">
        <div className="logo">
          <img className='tttr' src={ttr} alt="logo" />
     <ul className="menu">
          <li> <Link to="">Home</Link></li>
          <li> <Link to="rot3">Blog</Link></li>
          <li> <Link to="rot4">Order</Link></li>
          <li> <Link to="rot5">More</Link> </li>
          <li> <Link to="rot6">About us</Link></li>
          <li> <Link to="rot7"> Treads</Link></li>
        </ul>
        </div>

   
      </nav>

 
      <div className="hero">
        <div className="left">
          <p className="small-text">Delicious Cafe</p>

          <h1>Sweet Treats,<br/>Perfect Eats</h1>

          <div className="buttons">
            <button className="btn1">Shop Now</button>
            <button className="btn2">Learn More</button>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Top1
