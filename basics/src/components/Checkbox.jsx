import React, { useState } from 'react'

const Checkbox = () => {
  const [skills, setSkills] = useState([]);
  const handleSkills = (event) => {
    console.log(event.target.value, event.target.checked);
    if(event.target.checked) {
      setSkills([...skills," ", event.target.value])
    } else {
      setSkills([...skills.filter((item) => item!=event.target.value)])
    }
  }
  return (
    <div>
        <h1>Handle Checkbox in React js</h1>
        <h3>Select Your Skills</h3>
        <input onChange={handleSkills} type="checkbox" id='react' value="React" />
        <label htmlFor="react">React</label> <br />

        <input onChange={handleSkills} type="checkbox" id='angular' value='Angular' />
        <label htmlFor="angular">Angular</label> <br />

        <input onChange={handleSkills} type="checkbox" id='java' value='Java' />
        <label htmlFor="java">Java</label> <br />

        <input onChange={handleSkills} type="checkbox" id='vue' value="Vue" />
        <label htmlFor="vue">Vue</label> <br /> <hr />

        <p>Your choice: <b>{skills}</b></p>

    </div>
  )
}

export default Checkbox