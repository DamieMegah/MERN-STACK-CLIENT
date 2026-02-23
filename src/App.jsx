import { useState } from 'react';
import  'bootstrap/dist/css/bootstrap.min.css';
import Signup from './Signup.jsx';
import Login from './Login.jsx';
import  Home from './Home.jsx';
import {BrowserRouter , Routes, Route, Link} from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
  <BrowserRouter>
    <Routes>
       <Route path='/register' element={<Signup />} />
        <Route path='/login' element={<Login />} />
          <Route path='/home' element={<Home />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App
