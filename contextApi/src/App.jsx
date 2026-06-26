import { useState, useEffect } from 'react';
import Login from "./component/login"
import Profile from "./component/profile"
import { ThemeProvider } from "./context/theme";
import UserContextProvider from "./context/userContextProvider"

function App() {
    const [themeMode, setThemeMode] = useState("dark");

    const lightTheme = () => {
        setThemeMode("light");
    }

    const darkTheme = () => {
        setThemeMode("dark");
    }

    useEffect(() => {
        const html = document.querySelector('html');
        html.classList.remove("light", "dark");
        html.classList.add(themeMode);
    }, [themeMode]);
 
    return (
        <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
            <UserContextProvider>
                <div className="ambient-glow glow-1"></div>
                <div className="ambient-glow glow-2"></div>
                
                <div className="app-container">
                    <div className="header-controls">
                        <button 
                            className="theme-toggle-btn" 
                            onClick={themeMode === "light" ? darkTheme : lightTheme}
                            title={`Switch to ${themeMode === "light" ? "Dark" : "Light"} Mode`}
                            aria-label="Toggle theme"
                        >
                            {themeMode === "light" ? (
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 3c.132 0 .263 0 .393.007a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992V3zm0 2a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/>
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0-7a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 16a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM3.515 4.929a1 1 0 0 1 1.414 0l1.414 1.414a1 1 0 1 1-1.414 1.414L3.515 6.343a1 1 0 0 1 0-1.414zm14.142 14.142a1 1 0 0 1 1.414 0l1.414 1.414a1 1 0 0 1-1.414 1.414l-1.414-1.414a1 1 0 0 1 0-1.414zM2 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm16 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM4.929 20.485a1 1 0 0 1 0-1.414l1.414-1.414a1 1 0 1 1 1.414 1.414l-1.414 1.414a1 1 0 0 1-1.414 0zM19.071 4.929a1 1 0 0 1 0 1.414l-1.414 1.414a1 1 0 1 1-1.414-1.414l1.414-1.414a1 1 0 0 1 1.414 0z"/>
                                </svg>
                            )}
                        </button>
                    </div>

                    <div className="glass-card">
                        <h1 className="app-title">AuthPortal</h1>
                        <p className="app-subtitle">Secure access & session management</p>
                        
                        <Login />
                        <Profile />
                    </div>
                </div>
            </UserContextProvider>
        </ThemeProvider>
    );
}

export default App