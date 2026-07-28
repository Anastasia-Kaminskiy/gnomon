import { useState } from 'react'
import reactLogo from './assets/react.svg'
import appLogo from '/favicon.svg'
import PWABadge from './PWABadge.tsx'
import './App.css'
import { GoogleLogInButton } from './components/GoogleLogInButton.tsx'



function App() {
  const [count, setCount] = useState(0);
  

   

  return (
    <>
    
      <h1>gnomon</h1>
      <div className="card">
        
            <GoogleLogInButton/>
        </div>
      <PWABadge />
      
    </>
  )
}

export default App
