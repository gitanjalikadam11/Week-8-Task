import { useState } from 'react'
import { searchShows } from '../services/tvmazeApi'
import ShowCard from '../components/ShowCard'

function Search() {
  const [query, setQuery] = useState('')
  const [shows, setShows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSearch(e) {
    e.preventDefault()

    if (!query.trim()) return

    setLoading(true)
    setError('')
    setShows([])

    try {
      const data = await searchShows(query)
      setShows(data)

      if (data.length === 0) {
        setError('No shows found.')
      }
    } catch {
      setError('Unable to search. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-purple-400 mb-6">
        Search TV Shows
      </h1>

      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search a TV show..."
          className="flex-1 p-3 rounded-lg bg-gray-800 border border-gray-600"
        />

        <button className="bg-purple-600 px-6 rounded-lg">
          Search
        </button>
      </form>

      {loading && <p>Searching...</p>}
      {error && <p className="text-yellow-400">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {shows.map(show => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </div>
  )
}

export default Search
