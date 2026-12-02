import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/Navbar.jsx'
import AddMoreUser from './components/AddMoreUser.jsx'
import ExpenseTracker from './components/ExpenseTracker.jsx'

function App() {
  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);

  const handleCreateGroup = (newGroup) => {
    setGroup(newGroup);
    setExpenses([]);
  };

  const handleAddExpense = (newExpense) => {
    setExpenses([...expenses, newExpense]);
  };

  return (
    <>
     <Navbar title= "SplitEase" Home = "Home" About = "About"/> 
    
    {!group ? (<AddMoreUser onCreateGroup={handleCreateGroup}/>
    ): (<ExpenseTracker
          group={group}
          expenses={expenses}
          onAddExpense={handleAddExpense}
        />)} 
    </>

    
  )
}

export default App
