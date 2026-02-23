import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FormControlled from './components/ControlledComp'
import UnControlledComp from './components/uncomtrolledComp'
import Users from './components/validationForm'
import CounterData from './components/test'
import HandleFormData from './components/addItems'

import HandleEffect from './components/Hooks/useEffect'
import HandleApi from './components/Hooks/useEffect'
import ControlledComp from './components/parentChild'
import { UserProvider } from './context/useContext'
import Home from './context/Home'
import Tabs from './components/Tabs/tabs'
import HandleCount from './components/Practice/counter'
import Counter from './components/Practice/counter'

function App() {


  return (
    <div>

      {/* <Tabs defaultIndex={0}>
        <Tabs.List>
          <Tabs.Tab index={0}>Home</Tabs.Tab>
          <Tabs.Tab index={1}>Profile</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panels>
          <Tabs.Panel index={0}>Home Content</Tabs.Panel>
          <Tabs.Panel index={1}>Profile Content</Tabs.Panel>
        </Tabs.Panels>
      </Tabs> */}
      {/* <HandleCount /> */}
      <Counter />

    </div>
  )
}

export default App
// 