import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Search from './pages/Search'
import ShowDetails from './pages/ShowDetails'
import Watchlist from './pages/Watchlist'
import Contact from './pages/Contact'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/show/:id" element={<ShowDetails />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer className="text-center p-6 mt-10 bg-gray-900 text-gray-400">
        TV data provided by{' '}
        <a
          href="https://www.tvmaze.com/"
          target="_blank"
          rel="noreferrer"
          className="text-purple-400 underline"
        >
          TVmaze
        </a>
      </footer>
    </>
  )
}

export default App
