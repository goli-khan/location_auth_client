import React from "react";
import Location from './pages/location.jsx'
import Login from "./components/login";
import Register from "./components/register";

import Navbar from "./components/navbar";
import { BrowserRouter, Route, Routes } from "react-router";
import Admin from "./components/Admin";
import Profile from "./components/Profile";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route index element={<Register />} />
        <Route path='/admin' element={<Admin />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </>
  );
};

export default App;


