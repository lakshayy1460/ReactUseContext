import './App.css'
import { createContext, useState } from 'react'
import ChildA from './components/ChildA';

// Step 1: create context
const userContext = createContext();
const themeContext = createContext();

// Step 2: wrap all these child inside a provider
// Step 3: pass the value
// Step 4: consumer me jaake value consume karle

function App() {
const [user, SetUser] = useState({name: "Lakshay"});  // value
const [theme, setTheme] = useState('light');

  return (
    <>
    <userContext.Provider value={user}>
      <themeContext.Provider value={{theme, setTheme}} >  
        <div id='container' style={{backgroundColor: theme==='light'?"beige":"black"}}>
        <ChildA />
        </div>
      </themeContext.Provider>
    </userContext.Provider>
    </>
  )
}

export default App
export {userContext}
export {themeContext}

