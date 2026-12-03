import React from 'react'
import { useState } from 'react'

function Counter() {
    const [count,setCount]=useState(0);
    const [visible,setVisible]=useState(true);

    function increaseByOne(val){
      consolee.log(val);
      return val+1;
    }

  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>setCount(increaseByOne(count)}>
    Increment
    </button>
    <button onClick={()=>{setCount(count-1)}}>
    Decrement
    </button>

    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"}Text
      </button>
      {visible && <p>Hello! I am visible right now.</p>}
    </div>
    </>
  )
}

export default Counter