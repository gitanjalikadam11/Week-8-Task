import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getShowDetails } from '../services/tvmazeApi'

function ShowDetails() {
  const { id } = useParams()
  const [show, setShow] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchDetails() {
      setLoading(true)
      setError('')

      try {
        const data = await getShowDetails(id)
        setShow(data)
      } catch {
        setError('Unable to load show details.')
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [id])

  if (loading) return <p className="p-10">Loading details...</p>
  if (error) return <p className="p-10 text-red-400">{error}</p>
  if (!show) return null

  const summary = show.summary
    ? show.summary.replace(/<[^>]*>/g, '')
    : 'No description available.'

  return (
    <div className="p-8 flex flex-col md:flex-row gap-8">
      {show.image?.original && (
        <img
          src={show.image.original}
          alt={show.name}
          className="w-full md:w-80 rounded-xl object-cover"
        />
      )}

      <div>
        <h1 className="text-4xl font-bold text-purple-400 mb-4">
          {show.name}
        </h1>

        <p className="text-yellow-400 mb-3">
          ⭐ {show.rating?.average ?? 'Not rated'}
        </p>

        <p className="mb-3">
          <strong>Genres:</strong> {show.genres?.join(', ') || 'N/A'}
        </p>

        <p className="mb-3">
          <strong>Language:</strong> {show.language || 'N/A'}
        </p>

        <p className="mb-3">
          <strong>Premiered:</strong> {show.premiered || 'N/A'}
        </p>

        <p className="mb-3">
          <strong>Status:</strong> {show.status || 'N/A'}
        </p>

        <h2 className="text-xl font-bold mt-5 mb-2">Description</h2>
        <p className="text-gray-300">{summary}</p>

        {show.officialSite && (
          <a
            href={show.officialSite}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-5 text-purple-400 underline"
          >
            Official Website
          </a>
        )}
      </div>
    </div>
  )
}

export default ShowDetails
