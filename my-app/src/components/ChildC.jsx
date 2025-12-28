import React, { useContext } from 'react'
import {userContext, themeContext} from '../App'

function ChildC() {
    const user = useContext(userContext);
    const {theme, setTheme} = useContext(themeContext);

    function toggleTheme() {
      if(theme === 'light') {
        setTheme('dark')
        
      } else {
        setTheme('light')
      }
    }

  return (
    <div>
        <div id='user-container' style={{color: theme==='light'?"black":"beige"}}>
          User: {user.name} 
        </div>
        <button onClick={toggleTheme}>
          Change theme 
        </button>
    </div>
  )
}

export default ChildC