import React, { useEffect, useState } from 'react'

const NumbersList = () => {
    const [num, setNum] = useState(0);
    
  return (
    <>
        <div>{num}</div>
        <button onClick={() => setNum(num+3)}>increment by 3</button>
    </>
  )
}

export default NumbersList