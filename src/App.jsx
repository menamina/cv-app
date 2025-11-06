import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Info from './info.jsx';
import Experience from './experience.jsx';
import Education from './education.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div class="mainContain">
        <Info></Info>
        <Education></Education>
        <Experience></Experience>
      </div>
    </>
  )
}

export default App
