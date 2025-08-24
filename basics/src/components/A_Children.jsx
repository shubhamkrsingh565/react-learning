import React from 'react'

const A_Children = ({displayName, name="Anil"}) => {
  return (
    <div>
        <button onClick={() => displayName(name)}>Display Name</button>
    </div>
  )
}

export default A_Children