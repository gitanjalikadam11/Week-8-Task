import ShowCard from '../components/ShowCard'
import { useWatchlist } from '../context/WatchlistContext'

function Watchlist() {
  const { watchlist } = useWatchlist()

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-purple-400 mb-8">
        My Watchlist
      </h1>

      {watchlist.length === 0 ? (
        <p className="text-gray-300">
          Your watchlist is empty. Add some shows!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {watchlist.map(show => (
            <ShowCard key={show.id} show={show} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Watchlist
