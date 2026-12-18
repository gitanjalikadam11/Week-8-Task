const BASE_URL = 'https://api.tvmaze.com'

// Get TV shows
export async function getShows() {
  const response = await fetch(`${BASE_URL}/shows?page=0`)

  if (!response.ok) {
    throw new Error('Failed to fetch TV shows')
  }

  return response.json()
}

// Search TV shows
export async function searchShows(query) {
  const response = await fetch(
    `${BASE_URL}/search/shows?q=${encodeURIComponent(query)}`
  )

  if (!response.ok) {
    throw new Error('Failed to search TV shows')
  }

  const data = await response.json()
  return data.map(item => item.show)
}

// Get show details
export async function getShowDetails(id) {
  const response = await fetch(`${BASE_URL}/shows/${id}`)

  if (!response.ok) {
    throw new Error('Failed to fetch show details')
  }

  return response.json()
}
