import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Getdata from './Getdata'
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [count, setCount] = useState(0)

return (
  <div>
    <h2>React Component</h2>

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/get" element={<Getdata />} />
      </Routes>
    </BrowserRouter>
  </div>
);
}

export default App
