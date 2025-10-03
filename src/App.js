import './App.css';
import Home from './Components/Home/Home';
import Login from './Components/Login/Login';
import { Routes, Route } from "react-router-dom";
import Popular from './Components/Popular/Popular';


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/popular" element={<Popular/>} />
       
      </Routes>
    </>
  );
}

export default App;
