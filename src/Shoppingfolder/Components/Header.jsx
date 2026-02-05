import React from 'react'

const Header = () => {
  return (
    <div className='headersection'>
      <div className="left">
        <div className="title">
          <h2>
             Golden Shopping Mall
          </h2>
        </div>
      </div>
      <div className="center">
        <ul>
          <li>Woman</li>
          <li>Men</li>
          <li>Children</li>
          <li>Beauty</li>
        </ul>
      </div>
      <div className="search">
        <input type="text"placeholder='Search...' />
      </div>
      <div className="right">
        <div className="signin">
          SignIN / signUP
        </div>
        <div className="cart">
          <span className="cart-icon">🛒</span>
          Cart
        </div>
      </div>

      
    </div>
  )
}

export default Header
