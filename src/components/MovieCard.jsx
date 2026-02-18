import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import { getImageUrl, truncateText } from '../utils/constants';
import MovieModal from './MovieModal';

const MovieCard = ({ movie }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!movie) return null;

  const posterUrl = getImageUrl(movie.poster_path);
  const rating = movie.vote_average?.toFixed(1) || 'N/A';

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.05, y: -10 }}
        className="relative flex-shrink-0 w-40 md:w-48 cursor-pointer group"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Card Container */}
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          {/* Image */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-800 animate-pulse" />
          )}
          
          <img
            src={posterUrl}
            alt={movie.title}
            onLoad={() => setImageLoaded(true)}
            className="w-full h-64 md:h-72 object-cover transition-all duration-300"
          />

          {/* Overlay - Only visible on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-4 flex flex-col justify-between"
          >
            {/* Top - Rating */}
            <div className="flex justify-end">
              <div className="bg-yellow-400 text-black px-2 py-1 rounded font-bold text-sm">
                {rating}
              </div>
            </div>

            {/* Bottom - Info and Play Button */}
            <div>
              <h3 className="text-white font-bold text-sm mb-2 line-clamp-2">
                {movie.title}
              </h3>
              <p className="text-gray-300 text-xs mb-3 line-clamp-2">
                {truncateText(movie.overview, 80)}
              </p>
              
              {/* Play Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded flex items-center justify-center gap-2 font-semibold transition"
              >
                <FiPlay size={16} />
                Play
              </motion.button>
            </div>
          </motion.div>

          {/* Badge for new releases */}
          {new Date(movie.release_date).getFullYear() === new Date().getFullYear() && (
            <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
              NEW
            </div>
          )}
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

export default MovieCard;
