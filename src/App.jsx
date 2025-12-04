import React from 'react'
import BasicApiFetch from './ApiFetch/BasicApiFetch.jsx'
import FetchingDataUsingAsyncAwait from './ApiFetch/FetchingDataUsingAsyncAwait.jsx'

const App = () => {
  return (
    <div>
      <BasicApiFetch />
      <FetchingDataUsingAsyncAwait />
    </div>
  )
}

export default App