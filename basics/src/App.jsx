import React, { useState } from 'react'
import Toggle from './components/Toggle'
import InputField from './components/InputField'
import ControlledComponent from './components/ControlledComponent'
import Checkbox from './components/Checkbox'
import RadioDropdown from './components/RadioDropdown'
import Clock from './components/Clock'
import College from './components/College'
import RefComponent from './components/RefComponent'
import UncontrolledComp from './components/UncontrolledComp'
import A_Parent from './components/A_Parent'
import UseFormStatusHook from './components/UseFormStatusHook'
import UseTransitionHook from './components/UseTransitionHook'
import UpdateObjectInState from './components/UpdateObjectInState'
import UseActionHookForm from './components/UseActionHookForm'
import useToggle from './components/useToggle'

const App = () => {
  const [value, toggleValue] = useToggle(true);
  return (
    <div>
      {/* <Toggle/> */}
      {/* <InputField/> */}
      {/* <ControlledComponent/> */}
      {/* <Checkbox/> */}
      {/* <RadioDropdown/> */}
      {/* <Clock/> */}
      {/* <College/> */}
      {/* <RefComponent/> */}
      {/* <UncontrolledComp/> */}

      {/* Pass function as Props */}
      {/* <A_Parent/> */}

      {/* useFormStatus Hook */}
      {/* <UseFormStatusHook/> */}
      {/* <UseTransitionHook/> */}
      {/* <UpdateObjectInState /> */}
      {/* <UseActionHookForm/> */}

      {/* Custom Hooks  */}
      <div>
        <button onClick={toggleValue}>Toggle Heading</button>
        <button onClick={() => toggleValue(false)}>Hide Heading</button>
        <button onClick={() => toggleValue(true)}>Show Heading</button>

        {
          value ? <h1>Custom Hooks in React</h1> : null
        }
        
      </div>
    </div>
  )
}

export default App