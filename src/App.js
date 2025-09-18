import React from 'react'
import Form from './Components/Form'
import PackingList from './Components/PackingList'
import Stats from './Components/Stats'
import Logo from './Components/Logo'

function App() {
  return (
    <div className='app'>
        <Logo/>
        <Form/>
        <PackingList/>
        <Stats/>
    </div>
  )
}

export default App



