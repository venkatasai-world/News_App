import React, { useState } from 'react'
import Navbar from './components/Navbar'
import NewBoard from './components/NewBoard'

const App = () => {
  const [category, setCategory] = useState('general')

  return (
    <div>
      <Navbar category={category} setCategory={setCategory} />
      <NewBoard category={category} />
    </div>
  )
}

export default App
