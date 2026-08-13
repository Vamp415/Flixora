// SEO utility for managing dynamic metadata

export const updateMovieMetadata = (movie) => {
  if (!movie) return

  const { title, release_date, poster_path, backdrop_path, id } = movie
  const year = release_date ? release_date.split('-')[0] : ''
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const movieUrl = `https://flixora.thinkpixel.org/movies/${id}-${slug}`
  const imageUrl = poster_path 
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : backdrop_path
      ? `https://image.tmdb.org/t/p/w1280${backdrop_path}`
      : 'https://flixora.thinkpixel.org/hero.png'

  // Update title
  document.title = `${title} (${year}) — Rating, Overview & Trailer | Flixora`

  // Update or create meta description
  updateMetaTag('name', 'description', `Discover ${title} (${year}) on Flixora. Explore the movie overview, rating, release date, language, poster, and trailer.`)

  // Update canonical URL
  updateLinkTag('canonical', movieUrl)

  // Update Open Graph tags
  updateMetaTag('property', 'og:title', `${title} (${year}) | Flixora`)
  updateMetaTag('property', 'og:description', `Discover ${title} on Flixora. Explore the movie overview, rating, release date, language, poster, and trailer.`)
  updateMetaTag('property', 'og:url', movieUrl)
  updateMetaTag('property', 'og:image', imageUrl)
  updateMetaTag('property', 'og:image:alt', `${title} movie poster`)

  // Update Twitter tags
  updateMetaTag('name', 'twitter:title', `${title} (${year}) | Flixora`)
  updateMetaTag('name', 'twitter:description', `Discover ${title} on Flixora. Explore the movie overview, rating, release date, language, poster, and trailer.`)
  updateMetaTag('name', 'twitter:image', imageUrl)
  updateMetaTag('name', 'twitter:image:alt', `${title} movie poster`)

  // Update robots
  updateMetaTag('name', 'robots', 'index, follow')
}

export const updateHomepageMetadata = () => {
  document.title = 'Flixora — Discover Movies, Trending Films & Hidden Gems'
  updateMetaTag('name', 'description', 'Discover trending movies, explore popular films, search for your next favorite movie, and find hidden gems with Flixora.')
  updateLinkTag('canonical', 'https://flixora.thinkpixel.org/')
  updateMetaTag('property', 'og:title', 'Flixora — Discover Movies, Trending Films & Hidden Gems')
  updateMetaTag('property', 'og:url', 'https://flixora.thinkpixel.org/')
  updateMetaTag('name', 'twitter:title', 'Flixora — Discover Movies, Trending Films & Hidden Gems')
  updateMetaTag('name', 'twitter:url', 'https://flixora.thinkpixel.org/')
}

export const addMovieStructuredData = (movie) => {
  if (!movie) return

  const { title, release_date, overview, poster_path, backdrop_path, vote_average, vote_count, id, original_language } = movie
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const movieUrl = `https://flixora.thinkpixel.org/movies/${id}-${slug}`
  const imageUrl = poster_path 
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : backdrop_path
      ? `https://image.tmdb.org/t/p/w1280${backdrop_path}`
      : 'https://flixora.thinkpixel.org/hero.png'

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: title,
    url: movieUrl,
    image: imageUrl,
    description: overview || `Discover ${title} on Flixora.`,
    datePublished: release_date,
    inLanguage: original_language || 'en',
    director: {
      '@type': 'Person',
      name: 'Director information not available'
    },
    creator: {
      '@id': 'https://hardik.thinkpixel.org/#person'
    },
    publisher: {
      '@id': 'https://www.thinkpixel.org/#organization'
    }
  }

  // Only add rating if it exists and is from TMDB (not Flixora user ratings)
  if (vote_average && vote_count) {
    structuredData.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: vote_average.toFixed(1),
      ratingCount: vote_count,
      bestRating: '10',
      worstRating: '1'
    }
  }

  removeExistingMovieStructuredData()
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.id = 'movie-structured-data'
  script.textContent = JSON.stringify(structuredData)
  document.head.appendChild(script)
}

export const removeExistingMovieStructuredData = () => {
  const existingScript = document.getElementById('movie-structured-data')
  if (existingScript) {
    existingScript.remove()
  }
}

function updateMetaTag(attribute, name, content) {
  let element = document.querySelector(`meta[${attribute}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function updateLinkTag(rel, href) {
  let element = document.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}
