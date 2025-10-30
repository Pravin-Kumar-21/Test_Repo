import './App.css'
import './Components/NavBar/NavBar.jsx'
import NavBar from './Components/NavBar/NavBar.jsx'
import Recipe from './Components/Recipe/Recipe.jsx'
import UserPrompt from './Components/UserPrompt/UserPrompt.jsx'

function App() {

  return (
      <div>
        <NavBar/>        
        <UserPrompt/>              
      </div>
      
  )
}

export default App
