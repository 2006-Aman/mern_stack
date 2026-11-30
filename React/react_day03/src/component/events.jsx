import React from 'react'

const Events = () => {
    //useState =>to initialize the state and to update the state
    const [text, setText] = React.useState('')


    const handleClick = (name) => {
        console.log(`Button clicked by ${name}!`)
    }

    const handleChange = (event) => {
        console.log(event.target.value )
        setText(event.target.value)
    }
  return (
    <div>
      <input type="text" placeholder='Enter your name' onChange={handleChange} />
      <button onClick={() => handleClick('Aman')}>great</button>
      <br />
      <h1>{text}</h1>
    </div>
  )
}

export default Events
