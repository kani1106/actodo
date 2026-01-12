
import Header from "./components/Header";
import Card from "./components/Card";
import TodoContainer from "./components/TodoContainer";
import { BrowserRouter,Route,Routes } from "react-router-dom";
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from "./pages/Landing";
import { useState } from 'react';
import ReactDOM from 'react-dom/client';

const root = ReactDOM.createRoot(document.getElementById('root'));



function App() {

  const [users, setusers] = useState(
    [
      {
        username:"kani",
        password:"123"
      }
    ]
  )

  return (

    < div >
      <BrowserRouter>
        <Routes>

          <Route path='/' element={<Login users={users} setusers={setusers}/>}></Route>
          <Route path='/signup' element={<Signup users={users} setusers={setusers}/>}></Route>
          <Route path='/landing' element={<Landing/>}></Route>

        </Routes>
      </BrowserRouter>



    </div >

  )
}

root.render(<App />);

export default App ;