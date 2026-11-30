import React from 'react'

const navbar = () => {
  return (
    <div style={{
        display:"flex", 
        justifyContent:"end", 
        padding:"10px",
        gap:"20px",
        border:"1px solid black",}}>
      <p>Navbar</p>
      <p>Home</p>
      <p>Product</p>
      <p>Cart</p>
      <p>Profile</p>

    </div>
  )
}

export default navbar

