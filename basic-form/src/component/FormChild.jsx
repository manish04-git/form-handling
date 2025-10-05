import React from 'react'

const FormChild = ({user}) => {
  console.log(user);
  
  return (
    <div>
      <p>{user.name || 'username :'}</p>
      <p>{user.email || 'email :'}</p>
      <p>{user.number ||"number:"}</p>
    </div>
  )
}

export default FormChild