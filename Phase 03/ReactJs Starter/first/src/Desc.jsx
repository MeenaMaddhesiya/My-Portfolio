import React from 'react'

const Desc = ({clicker,children}) => {
    if(true){
        clicker();
    }
  return (
    <>
    {children}
    <div>Desc</div>
    </>
  )
}

export default Desc
