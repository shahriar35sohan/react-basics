import React from 'react'

const Button = () => {
    const handleClick = () => {
        alert("Button clicked!");
    }
  return (
    <div onClick={handleClick}>Click me!</div>
  )
}

export default Button