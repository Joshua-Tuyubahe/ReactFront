import React from 'react'

export default function Login() {
  return (
    <div>
         <h2>Login</h2>
      <form>
        <label>Username:</label><br />
        <input type="text" placeholder="Enter username" /><br /><br />

        <label>Password:</label><br />
        <input type="password" placeholder="Enter password" /><br /><br />

        <button type="submit">Login</button>
        Don't have an account <a href="/Register">register</a>
      </form>
    </div>
  )
}
