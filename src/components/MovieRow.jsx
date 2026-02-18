import { useRef } from 'react';
import { motion } from 'framer-motion';
import { MdNavigateNext, MdNavigateBefore } from 'react-icons/md';
import MovieCard from './MovieCard';
import SkeletonLoader from './SkeletonLoader';

const MovieRow = ({ title, movies, loading, error }) => {
  const scrollRef = useRef(null);
  const isScrolling = useRef(false);

  const scroll = (direction) => {
    if (isScrolling.current) return;
    isScrolling.current = true;

    const scrollAmount = 400;
    const scrollDirection = direction === 'left' ? -scrollAmount : scrollAmount;

    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: scrollDirection,
        behavior: 'smooth',
      });
    }

    setTimeout(() => {
      isScrolling.current = false;
    }, 500);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="mb-12 px-4 md:px-8"
    >
      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">{title}</h2>

      {/* Error State */}
      {error && (
        <div className="bg-red-900 bg-opacity-30 border border-red-600 rounded-lg p-4 text-red-400 mb-4">
          {error}
        </div>
      )}

      {/* Movies Container */}
      <div className="relative group">
        {/* Left Navigation Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/3 -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition opacity-0 group-hover:opacity-100 duration-300 md:block hidden"
        >
          <MdNavigateBefore size={28} />
        </motion.button>

        {/* Movies Carousel */}
        <div
          ref={scrollRef}
          className="carousel flex gap-2 md:gap-4 overflow-x-auto scroll-smooth"
        >
          {loading ? (
            // Skeleton Loaders
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex-shrink-0">
                <SkeletonLoader />
              </div>
            ))
          ) : movies && movies.length > 0 ? (
            // Movie Cards
            movies.map((movie) => (
              <div key={movie.id} className="flex-shrink-0">
                <MovieCard movie={movie} />
              </div>
            ))
          ) : (
            <div className="text-gray-400 py-8">No movies available</div>
          )}
        </div>

        {/* Right Navigation Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/3 -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition opacity-0 group-hover:opacity-100 duration-300 md:block hidden"
        >
          <MdNavigateNext size={28} />
        </motion.button>
      </div>
    </motion.section>
  );
};

export default MovieRow;
