import React, {useState, useContext} from 'react'
import UserContext from '../context/useContext'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const {user, setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (username.trim() && password.trim()) {
            setUser({username, password})
        }
    }

    if (user) return null;

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <h2 className="card-title">Sign In</h2>
            
            <div className="form-group">
                <label htmlFor="username">Username</label>
                <div className="input-container">
                    <input 
                        id="username"
                        type='text'
                        value={username}
                        onChange={(e) => setUsername(e.target.value) }
                        placeholder='Enter your username'
                        className="form-input"
                        required
                    />
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                </div>
            </div>
            
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-container">
                    <input 
                        id="password"
                        type='password' 
                        value={password}
                        onChange={(e) => setPassword(e.target.value) }
                        placeholder='Enter your password'
                        className="form-input"
                        required
                    />
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                    </svg>
                </div>
            </div>
            
            <button type="submit" className="btn-primary">Continue</button>
        </form>
    )
}

export default Login
