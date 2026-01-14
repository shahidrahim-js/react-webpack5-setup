import React from 'react'

function App() {
  return (
    <div className='min-h-screen text-white flex items-center justify-center flex-col'>
      <h1 className='text-teal-700 text-4xl text-center'>Wow!! <br/> React + Webpack 5 is working 🚀</h1>
      <h3 className='text-2xl font-bold text-red-800'>Date is {new Date().toLocaleString()}</h3>
    </div>
  )
}

export default App