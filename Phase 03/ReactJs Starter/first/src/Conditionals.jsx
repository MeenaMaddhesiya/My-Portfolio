import React from 'react';
import { useState } from 'react';

export const Conditionals = () => {
    const [isVisible,setIsVisible]=useState(true);
  return (
    <>
    <button onClick={() =>setIsVisible(!isVisible)}>Toggle</button>
    {
        isVisible? <h1>Dark</h1> :<h1>Light</h1>
    }
    {isVisible && <h1>Dark</h1>
    }

    </>
  )
}
