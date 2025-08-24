import React, { useTransition } from 'react'

const UseTransitionHook = () => {
   const [pending, startTransition] = useTransition();

   const handleTransition = () => {
    startTransition(async () => {
        await new Promise(res=> setTimeout(res, 2000))
    })
   }
  return (
    <div>
        <h2>useTransition Hook</h2>
        <button disabled={pending}  onClick={handleTransition}>Click me</button>
        <br />
        {
            pending ? "🌀 Updating...": null
        }
    </div>
  )
}

export default UseTransitionHook