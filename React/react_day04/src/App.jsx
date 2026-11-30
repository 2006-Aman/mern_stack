import React from 'react'
import Dashboard from './pages/Dashboard'
import LoginPges from './pages/LoginPges'
import Student from './pages/student'
import Todoapplication from './pages/Todoapplication'

const App = () => {
  const isloggedIn = false
  // if(age >= 18){ 
  //   return (
  //     <div>
  //       <h1>Welcome to the App!</h1>
  //       <p>You are eligible to access this content.</p>
  //     </div>
  //   )
  // }
  // else {
  //   return (
  //     <div>
  //       <h1>Access Denied</h1>
  //       <p>You must be at least 18 years old to access this content.</p>
  //     </div>
  //   )
  // }
  return(
    <div>
     
      <Todoapplication />
    </div>
  )
}

export default App
