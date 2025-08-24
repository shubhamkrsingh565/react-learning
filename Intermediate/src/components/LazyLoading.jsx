import React, { lazy, Suspense, useState } from 'react'
// import LazyLoadUserFile from './LazyLoadUserFile';

const User = lazy(() => import('./LazyLoadUserFile'));

const LazyLoading = () => {
    const [load, setLoad] = useState(false);
  return (
    <div >
        <h1 style={{marginBottom:'20px'}}>Lazy Loading</h1>

        <button onClick={() => setLoad(true)}>Load User</button>
       
        {/* Without lazy loading  */}
        {/* {
            load ? <LazyLoadUserFile/> : null
        } */}

        {/* With lazy loading  */}
        {
            load ? <Suspense fallback={<h3>loading...</h3>}><User/></Suspense> : null
        }


    </div>
  )
}

export default LazyLoading