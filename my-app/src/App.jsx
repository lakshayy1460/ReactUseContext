import './App.css'
import { createContext } from 'react'
import ChildA from './components/ChildA';

// Step 1: create context
const userContext = createContext();

// Step 2: wrap all these child inside a provider
// Step 3: pass the value
// Step 4: consumer me jaake value consume karle

function App() {
  return (
    <div>
        <ChildA value={userContext}/> 
    </div>
  )
}

export default App
