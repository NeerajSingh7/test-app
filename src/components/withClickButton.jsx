import React from 'react'

const withClickButton = (WrappedComp) => {
  return (props) => {
    const clickFunc = () => {
      alert('btn clicked')
    }
    return (
      <div onClick={clickFunc}>
        <WrappedComp {...props}/>
      </div>
    )
  }
    
}

export default withClickButton