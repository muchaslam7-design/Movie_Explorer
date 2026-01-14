import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Home from './Pages/Home/Home'
import Search from './Pages/Search/Search'
import MovieDetail from './Pages/MovieDetail/MovieDetail'
import './assets/Css/Style.css'
import Faviorties from './Pages/Faviorties/Faviorties'

const App = () => {
  return (
    <div>
       <Navbar />
       <div className="pt-24">
       <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/favorites" element={<Faviorties />} />
        </Routes>
        </div>
    
    
    </div>
  )
}

export default App
