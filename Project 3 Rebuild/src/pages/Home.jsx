import { useEffect, useState } from 'react'
import { getShows } from '../services/tvmazeApi'
import ShowCard from '../components/ShowCard'

function Home() {
  const [shows, setShows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchShows() {
      try {
        const data = await getShows()
        setShows(data.slice(0, 24))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchShows()
  }, [])

  if (loading) {
    return <p className="text-center p-10">Loading shows...</p>
  }

  if (error) {
    return <p className="text-center p-10 text-red-400">{error}</p>
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-purple-400 mb-8">
        Explore TV Shows
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {shows.map(show => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </div>
  )
}

export default Home
