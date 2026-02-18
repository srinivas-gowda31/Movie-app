export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280';
export const YOUTUBE_BASE_URL = 'https://www.youtube.com/embed';

export const getImageUrl = (posterPath) => {
  if (!posterPath) {
    return '/placeholder.jpg';
  }
  return `${IMAGE_BASE_URL}${posterPath}`;
};

export const getBackdropUrl = (backdropPath) => {
  if (!backdropPath) {
    return '/placeholder.jpg';
  }
  return `${BACKDROP_BASE_URL}${backdropPath}`;
};

export const getYoutubeEmbedUrl = (youtubeKey) => {
  if (!youtubeKey) return null;
  return `${YOUTUBE_BASE_URL}/${youtubeKey}?autoplay=0&controls=1`;
};

export const truncateText = (text, length = 150) => {
  if (!text) return '';
  return text.length > length ? `${text.substring(0, length)}...` : text;
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const getRatingColor = (rating) => {
  if (rating >= 8) return 'text-green-400';
  if (rating >= 6) return 'text-yellow-400';
  return 'text-red-400';
};

export const getTrailerUrl = (videos) => {
  if (!videos || !videos.results || videos.results.length === 0) {
    return null;
  }
  
  const trailer = videos.results.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  );
  
  return trailer ? trailer.key : null;
};
