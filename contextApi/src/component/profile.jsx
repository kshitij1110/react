import React, {useContext} from 'react'
import UserContext from '../context/useContext'

function Profile() {
    const {user, setUser} = useContext(UserContext)
    
    const handleLogout = () => {
        setUser(null)
    }

    if (!user) {
        return (
            <div className="profile-empty">
                <div className="profile-empty-icon">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                    </svg>
                </div>
                <p className="profile-empty-text">Please sign in to view your profile dashboard.</p>
            </div>
        )
    }

    return (
        <div className="profile-card">
            <div className="avatar-wrapper">
                <div className="avatar-ring"></div>
                <div className="avatar-image">
                    <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                </div>
            </div>

            <div className="welcome-badge">
                <span className="status-dot"></span>
                Active Session
            </div>

            <h2 className="profile-username">Welcome, {user.username}!</h2>
            <p className="profile-role">Portal Administrator</p>

            <div className="profile-stats">
                <div className="stat-item">
                    <span className="stat-val">Online</span>
                    <span className="stat-lbl">Status</span>
                </div>
                <div className="stat-item">
                    <span className="stat-val">Admin</span>
                    <span className="stat-lbl">Role</span>
                </div>
                <div className="stat-item">
                    <span className="stat-val">MFA</span>
                    <span className="stat-lbl">Security</span>
                </div>
            </div>

            <button className="btn-secondary" onClick={handleLogout}>
                Sign Out
            </button>
        </div>
    )
}

export default Profile