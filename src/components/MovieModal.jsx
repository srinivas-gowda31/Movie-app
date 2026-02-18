import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPlay } from 'react-icons/fi';
import { useMovieDetails } from '../hooks/useMovies';
import { getYoutubeEmbedUrl, getTrailerUrl, formatDate } from '../utils/constants';

const MovieModal = ({ isOpen, onClose, movieId }) => {
  const { movie, loading } = useMovieDetails(movieId);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const trailerKey = movie?.videos ? getTrailerUrl(movie.videos) : null;
  const trailerUrl = trailerKey ? getYoutubeEmbedUrl(trailerKey) : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4 md:p-0"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="glass w-full max-w-3xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl relative"
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition"
              >
                <FiX size={24} />
              </motion.button>

              {/* Content */}
              <div className="overflow-y-auto max-h-[90vh]">
                {loading ? (
                  <div className="flex items-center justify-center h-96">
                    <div className="animate-spin">
                      <div className="w-12 h-12 border-4 border-gray-600 border-t-red-600 rounded-full"></div>
                    </div>
                  </div>
                ) : movie ? (
                  <>
                    {/* Trailer */}
                    {trailerUrl && (
                      <div className="relative w-full aspect-video bg-black">
                        <iframe
                          src={trailerUrl}
                          title={movie.title}
                          className="w-full h-full"
                          allowFullScreen
                          loading="lazy"
                        ></iframe>
                      </div>
                    )}

                    {/* Movie Info */}
                    <div className="p-6 md:p-8 bg-gradient-to-b from-transparent via-netflix-black to-netflix-black">
                      {/* Title */}
                      <h2 className="text-3xl md:text-4xl font-black mb-2 text-white">
                        {movie.title}
                      </h2>

                      {/* Meta Info */}
                      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm md:text-base">
                        <div className="flex items-center gap-2">
                          <span className="text-yellow-400 font-bold">★</span>
                          <span className="text-white font-semibold">
                            {movie.vote_average?.toFixed(1)}/10
                          </span>
                        </div>
                        {movie.release_date && (
                          <span className="text-gray-400">
                            {formatDate(movie.release_date)}
                          </span>
                        )}
                        {movie.runtime && (
                          <span className="text-gray-400">
                            {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                          </span>
                        )}
                      </div>

                      {/* Genres */}
                      {movie.genres && movie.genres.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {movie.genres.slice(0, 3).map((genre) => (
                            <span
                              key={genre.id}
                              className="bg-red-600 bg-opacity-30 text-red-400 px-3 py-1 rounded-full text-sm"
                            >
                              {genre.name}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Overview */}
                      <div className="mb-6">
                        <h3 className="text-lg font-bold text-gray-300 mb-2">Synopsis</h3>
                        <p className="text-gray-400 leading-relaxed text-justify">
                          {movie.overview}
                        </p>
                      </div>

                      {/* Cast */}
                      {movie.credits?.cast && movie.credits.cast.length > 0 && (
                        <div className="mb-6">
                          <h3 className="text-lg font-bold text-gray-300 mb-2">Cast</h3>
                          <div className="flex flex-wrap gap-2">
                            {movie.credits.cast.slice(0, 5).map((actor) => (
                              <span
                                key={actor.id}
                                className="bg-gray-800 text-gray-300 px-3 py-1 rounded text-sm"
                              >
                                {actor.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Action Button */}
                      {trailerUrl && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="netflix-btn-primary w-full md:w-auto justify-center"
                        >
                          <FiPlay size={20} />
                          <span>Watch Trailer</span>
                        </motion.button>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-96 text-gray-400">
                    Failed to load movie details
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MovieModal;
