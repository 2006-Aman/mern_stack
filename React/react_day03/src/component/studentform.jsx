import React from 'react'
import StudentCard from './studentCard'

const Studentform = () => {
    const[name, setName] = React.useState('')
    const[email, setEmail] = React.useState('')
    const[age, setAge] = React.useState(17)
    const[imageUrl, setImageUrl] = React.useState('')
    const[student, setStudent] = React.useState(null)

    const handleSubmit = (event) => {
      event.preventDefault()
      setStudent({ name, email, age, imageUrl })
    }

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        width: '300px',
        height: '300px',
        justifyContent: 'center',
        alignItems: 'center',
        border: '1px solid #6b4747',
        }}>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" value={name} onChange={(event) => setName(event.target.value)} required /> 
        <br />
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <br />
        <label htmlFor="age">Age:</label>
        <input type="number" id="age" name="age" min="1" value={age} onChange={(event) => setAge(event.target.value)} required />
        <br />
        <label htmlFor="imageUrl">ImageUrl:</label>
        <input type="url" id="imageUrl" name="imageUrl" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} /> 
        <br />
        <button type="submit">Submit</button>
      </form>

      {student && <StudentCard student={student} />}
    </div>
  )
}

export default Studentform
