// // src/App.js
// import Header from "./components/Header";
// import Card from "./components/Card";
// import TodoConatainer from "./components/TodoContainer"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Landing from "./pages/Landing";
import { useState } from "react";
function App() {
   const [users, setusers] = useState([
    {
      username: "sai",
      password: "111"
    }
  ])
  return( 
    <div>
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login users={users} setusers={setusers} />} />
      <Route path='/signup' element={<SignUp users={users} setusers={setusers}/>} />
      <Route path='/landing' element={<Landing />} />

    </Routes>
  </BrowserRouter>
  </div>)
}

// ✅ This line is very important
export default App;
