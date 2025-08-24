import React, { useContext } from 'react'
import { SubjectContext } from '../context/ContextData'

const Subject = () => {
    const subject = useContext(SubjectContext);
  return (
    <div style={{backgroundColor:"sandybrown", padding:10, borderRadius: 10}}>
        <h1>Subject is : {subject}</h1>
    </div>
  )
}

export default Subject