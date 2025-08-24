import React from 'react'
import A_Children from './A_Children'

const A_Parent = () => {
    const displayName = (name) => {
        alert(name)
    }
  return (
    <div>
        <h1>Pass function as Props</h1>
        <h4>Call Parent component function from child component</h4>
        <A_Children displayName={displayName} name="Raman" /> <br /> 
        <A_Children displayName={displayName} name="Suman" /> <br />
        <A_Children displayName={displayName}  />
    </div>
  )
}

export default A_Parent