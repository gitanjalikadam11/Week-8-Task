import { Link } from 'react-router-dom'
import { useWatchlist } from '../context/WatchlistContext'

function ShowCard({ show }) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist()

  const isSaved = watchlist.some(item => item.id === show.id)

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg">
      {show.image?.medium ? (
        <img
          src={show.image.medium}
          alt={show.name}
          className="w-full h-72 object-cover"
        />
      ) : (
        <div className="h-72 flex items-center justify-center">
          No Image
        </div>
      )}

      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">{show.name}</h2>

        <p className="text-yellow-400 mb-3">
          ⭐ {show.rating?.average ?? 'Not rated'}
        </p>

        <div className="flex flex-wrap gap-2">
          <Link
            to={`/show/${show.id}`}
            className="bg-purple-600 px-3 py-2 rounded-lg"
          >
            Details
          </Link>

          <button
            onClick={() =>
              isSaved
                ? removeFromWatchlist(show.id)
                : addToWatchlist(show)
            }
            className="bg-gray-600 px-3 py-2 rounded-lg"
          >
            {isSaved ? 'Remove Saved' : 'Add to Watchlist'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ShowCard
