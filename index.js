import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from "react-router-dom";
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Home from './pages/Home';
import Topics from "./pages/Topics";
import Questions from "./pages/Questions";
import Quiz from "./pages/Quiz";
import Roadmaps from "./pages/Roadmaps";
import Navbar from './components/Navbar';
import Footer from './components/Footer';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}

  <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/topics" element={<Topics />} />

      <Route path="/questions" element={<Questions />} />

      <Route path="/quiz" element={<Quiz />} />

      <Route path="/roadmaps" element={<Roadmaps />} />

    </Routes>
    <Footer/>
  
  </BrowserRouter>

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
