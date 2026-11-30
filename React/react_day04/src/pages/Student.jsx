import React from 'react'

const student = () => {
    const names = ['Aman', 'Rohit', 'Sahil', 'Ramesh', 'Suresh']

  return (
    <div>
      {
        names.map((el)=>{
            return <div><h1>{el}</h1></div>
        })
      }
    </div>
  )
}

export default student
