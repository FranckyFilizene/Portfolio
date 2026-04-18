import React from 'react'

const Bouton = ({text, variant='primary', onClick, borderColor, textColor, borderWidth, width}) => {
  return (
    <button onClick = {onClick} 
    className ={`btn btn-${variant}`}
     style={{
        borderColor: borderColor,
        color: textColor,
        borderWidth : borderWidth,
        width : width,
      }}>
      {text}
    </button>
  )
}

export default Bouton
