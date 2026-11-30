import React from 'react'

const StudentCard = ({student}) => {
  return (
    <div>
        
        <div aria-live="polite">
          <h2>Student Details</h2>
          {student.imageUrl && <img src={student.imageUrl} alt={`${student.name}'s profile`} width="100" />}
          <p>Name: {student.name}</p>
          <p>Email: {student.email}</p>
          <p>Age: {student.age}</p>
        </div>
      
      
    </div>
  )
}

export default StudentCard
