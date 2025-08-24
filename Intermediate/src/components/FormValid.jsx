import React from 'react'
import FormValidation from './FormValidation'
import FormValiduseAction from './FormValiduseAction'

const FormValid = () => {
  return (
    <div style={{display:'flex', gap:10, marginTop:20}}>
        <FormValidation/>
        <FormValiduseAction/>
    </div>
  )
}

export default FormValid