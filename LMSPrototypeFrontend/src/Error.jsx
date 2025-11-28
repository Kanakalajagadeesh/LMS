import React from 'react'
import ErrorImage from './assets/404Error.png'

const Error = () => {
  return (
    <div>
      <img style={{width : "100%"}} src={ErrorImage} alt="error 404 not found" />
    </div>
  )
}

export default Error