import { useState } from 'react';
import { FiPlay, FiInfo } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { getBackdropUrl, getTrailerUrl, truncateText } from '../utils/constants';
import MovieModal from './MovieModal';

const HeroBanner = ({ movie, loading, error }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (error) {
    return (
      <div className="relative w-full h-screen bg-gradient-to-b from-netflix-gray to-netflix-black flex items-center justify-center pt-16">
        <div className="text-center max-w-md">
          <div className="text-red-500 text-lg font-bold mb-2">⚠️ Error Loading Movie</div>
          <p className="text-gray-400 text-sm">{error}</p>
          <p className="text-gray-500 text-xs mt-2">Please refresh the page or check your connection</p>
        </div>
      </div>
    );
  }

  if (loading || !movie) {
    return (
      <div className="relative w-full h-screen bg-gradient-to-b from-netflix-gray to-netflix-black flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-gray-600 border-t-red-600 rounded-full mx-auto mb-4"></div>
          <div className="animate-pulse text-gray-400">Loading featured movie...</div>
        </div>
      </div>
    );
  }

  const backdropUrl = getBackdropUrl(movie.backdrop_path);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-screen bg-cover bg-center overflow-hidden pt-16"
        style={{
          backgroundImage: `url(${backdropUrl})`,
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-transparent to-transparent"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-20 px-6 md:px-12">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl font-black mb-4 text-white drop-shadow-lg">
              {movie.title}
            </h1>

            <p className="text-base md:text-lg text-gray-300 mb-6 leading-relaxed max-w-xl">
              {truncateText(movie.overview, 200)}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-6 mb-6 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 font-bold text-lg">★</span>
                <span className="text-white font-semibold">{movie.vote_average?.toFixed(1)}/10</span>
              </div>
              <div className="text-gray-400 text-sm">
                {new Date(movie.release_date).getFullYear()}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
                className="netflix-btn-primary group"
              >
                <FiPlay size={20} className="group-hover:scale-110 transition" />
                <span>Watch Now</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
                className="netflix-btn-secondary group"
              >
                <FiInfo size={20} className="group-hover:scale-110 transition" />
                <span>More Info</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Modal */}
      <MovieModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        movieId={movie.id}
      />
    </>
  );
};

export default HeroBanner;
