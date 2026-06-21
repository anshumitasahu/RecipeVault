import { useState } from 'react'
import './App.css';
import NavBar from './NavBar'
import Home from './navigation/home'
// import Recipe from './navigation/recipe'

function App() {


  return (
    <>
      <NavBar></NavBar>
      <Home></Home>
      {/* <Recipe></Recipe> */}
    </>
  )
}

export default App