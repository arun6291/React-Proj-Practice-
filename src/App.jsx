import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FormControlled from './components/ControlledComp'
import UnControlledComp from './components/uncomtrolledComp'
import Users from './components/validationForm'
import CounterData from './components/test'
import HandleFormData from './components/addItems'

function App() {


  return (
    <div>
      {/* <FormControlled /> */}
      {/* <UnControlledComp />
      <Users /> */}
      {/* <CounterData /> */}
      <HandleFormData />
    </div>
  )
}

export default App
