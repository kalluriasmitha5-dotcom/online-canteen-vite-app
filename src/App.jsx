import {useState} from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import Snacks from './assets/Snacks.jsx';
import Drinks from './assets/Drinks.jsx';
import Food from './assets/Food.jsx';
import './assets/Snacks.css';
import './assets/Drinks.css';
import './assets/Food.css';
import Login from './assets/login';


function Navigation()
{
  const navigate = useNavigate();
  return(<>
    <header>
      <h1>🥗Online Canteen Ordering System</h1>
     
    </header>
    <div> 
      <button onClick={()=>navigate('/snacks')}>Snacks</button>
      <button onClick={()=>navigate('/drinks')}>Drinks</button>
      <button onClick={()=>navigate('/food')}>Food</button>
       <button onClick={()=>navigate('/login')}>Login</button>

    </div>
    </>
  );
}
function App(){
  return(
    <>
      <BrowserRouter>
        <Navigation/>
        <Routes>
          <Route path='/snacks' element={<Snacks/>}/>
          <Route path='/drinks' element={<Drinks/>}/>
          <Route path='/food' element={<Food />}/>
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;