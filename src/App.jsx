import React from 'react';
import ThemeToggle from './components/ThemeToggle'
import Card from './components/Card';

function App() {
  return (
    <div className='bg-bg min-h-screen text-text flex items-center justify-center flex-col'>
      <ThemeToggle />
      <div className='py-2.5' />
      <h1 className='text-teal-700 text-4xl text-center'>Wow!! <br/> React + Webpack 5 is working 🚀</h1>
      <h3 className='text-2xl font-bold text-red-800'>Date is {new Date().toLocaleString()}</h3>
      <div className='py-2.5' />
      <Card />
    </div>
  )
}

export default App