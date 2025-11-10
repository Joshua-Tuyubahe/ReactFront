import React from 'react'

export default function hello() {
  return (
    <div>
         <h2>Register</h2>
      <form>
        <label>Email:</label><br />
        <input type="email" placeholder="Enter email" /><br /><br />

        <label>Username:</label><br />
        <input type="text" placeholder="Enter username" /><br /><br />

        <label>Password:</label><br />
        <input type="password" placeholder="Enter password" /><br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  )
}
