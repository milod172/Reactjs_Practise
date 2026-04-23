import { useState } from 'react'
import './App.css'
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { Route, Routes } from 'react-router';
import NotFound from './components/NotFound';

function App() {
  const [bootcamp] = useState("Rookies");

  return (
    <>
      <Navbar />
      <Home bootcamp={bootcamp} />
    </>
  );
}

export default App
