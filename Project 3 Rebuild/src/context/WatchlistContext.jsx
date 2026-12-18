import { createContext, useContext, useEffect, useState } from 'react'

const WatchlistContext = createContext()

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('watchlist')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  function addToWatchlist(show) {
    setWatchlist(current =>
      current.some(item => item.id === show.id)
        ? current
        : [...current, show]
    )
  }

  function removeFromWatchlist(id) {
    setWatchlist(current => current.filter(show => show.id !== id))
  }

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  )
}

export function useWatchlist() {
  return useContext(WatchlistContext)
}
