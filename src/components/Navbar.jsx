import { useState } from 'react';
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Navbar = ({ onSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setSearchQuery('');
    }
  };

  window.addEventListener('scroll', handleScroll);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-netflix-black bg-opacity-95 backdrop-blur' : 'bg-gradient-to-b from-black to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <h1 className="text-3xl font-black text-red-600 tracking-tight">NETFLIX</h1>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-white hover:text-gray-300 transition">
              Home
            </a>
            <a href="#trending" className="text-white hover:text-gray-300 transition">
              Trending
            </a>
            <a href="#categories" className="text-white hover:text-gray-300 transition">
              Categories
            </a>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:block">
            <div className="relative flex items-center bg-gray-800 rounded-full px-4 py-2">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-white placeholder-gray-400 outline-none w-40 lg:w-56"
              />
              <button type="submit" className="ml-2 text-gray-400 hover:text-white">
                <FiSearch size={18} />
              </button>
            </div>
          </form>

          {/* User Avatar & Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* User Avatar */}
            <div className="hidden md:flex w-10 h-10 bg-red-600 rounded-full items-center justify-center text-white font-bold cursor-pointer hover:bg-opacity-80 transition">
              U
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 pb-4 space-y-4 border-t border-gray-700"
          >
            <form onSubmit={handleSearch} className="pt-4">
              <div className="relative flex items-center bg-gray-800 rounded-full px-4 py-2">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-white placeholder-gray-400 outline-none w-full"
                />
                <button type="submit" className="ml-2 text-gray-400">
                  <FiSearch size={18} />
                </button>
              </div>
            </form>
            <a href="#home" className="block text-white hover:text-gray-300">
              Home
            </a>
            <a href="#trending" className="block text-white hover:text-gray-300">
              Trending
            </a>
            <a href="#categories" className="block text-white hover:text-gray-300">
              Categories
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
