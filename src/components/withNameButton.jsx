import React from 'react'

const withNameButton = (WrappedComp) => {
    let name = "Button with added name";
    const newComp =(props) => {
        return (
            <WrappedComp text={name} {...props}/>
        )
    }
    return newComp;
}

export default withNameButton