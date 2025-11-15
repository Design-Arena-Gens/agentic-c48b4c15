'use client';

import { useState } from 'react';
import { Play, Info, Search, Bell, User, ChevronLeft, ChevronRight } from 'lucide-react';

interface Video {
  id: number;
  title: string;
  thumbnail: string;
  category: string;
  duration: string;
  year: string;
  rating: string;
}

const videos: Video[] = [
  { id: 1, title: "Cosmic Adventures", thumbnail: "https://picsum.photos/seed/1/400/225", category: "Sci-Fi", duration: "2h 15m", year: "2024", rating: "PG-13" },
  { id: 2, title: "Urban Legends", thumbnail: "https://picsum.photos/seed/2/400/225", category: "Thriller", duration: "1h 45m", year: "2024", rating: "R" },
  { id: 3, title: "Love in Paris", thumbnail: "https://picsum.photos/seed/3/400/225", category: "Romance", duration: "1h 55m", year: "2023", rating: "PG" },
  { id: 4, title: "Dark Shadows", thumbnail: "https://picsum.photos/seed/4/400/225", category: "Horror", duration: "1h 30m", year: "2024", rating: "R" },
  { id: 5, title: "Comedy Central", thumbnail: "https://picsum.photos/seed/5/400/225", category: "Comedy", duration: "1h 40m", year: "2023", rating: "PG-13" },
  { id: 6, title: "Action Hero", thumbnail: "https://picsum.photos/seed/6/400/225", category: "Action", duration: "2h 5m", year: "2024", rating: "PG-13" },
  { id: 7, title: "Mystery Files", thumbnail: "https://picsum.photos/seed/7/400/225", category: "Mystery", duration: "1h 50m", year: "2023", rating: "PG-13" },
  { id: 8, title: "Epic Journey", thumbnail: "https://picsum.photos/seed/8/400/225", category: "Adventure", duration: "2h 30m", year: "2024", rating: "PG" },
  { id: 9, title: "Future World", thumbnail: "https://picsum.photos/seed/9/400/225", category: "Sci-Fi", duration: "2h 0m", year: "2024", rating: "PG-13" },
  { id: 10, title: "Wild West", thumbnail: "https://picsum.photos/seed/10/400/225", category: "Western", duration: "1h 55m", year: "2023", rating: "R" },
  { id: 11, title: "Ocean Deep", thumbnail: "https://picsum.photos/seed/11/400/225", category: "Documentary", duration: "1h 20m", year: "2024", rating: "G" },
  { id: 12, title: "Dance Revolution", thumbnail: "https://picsum.photos/seed/12/400/225", category: "Musical", duration: "1h 45m", year: "2023", rating: "PG" },
];

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<Video>(videos[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Action', 'Comedy', 'Drama', 'Sci-Fi', 'Horror', 'Romance', 'Documentary'];

  const scrollRow = (direction: 'left' | 'right', rowId: string) => {
    const row = document.getElementById(rowId);
    if (row) {
      const scrollAmount = direction === 'left' ? -800 : 800;
      row.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full bg-gradient-to-b from-black to-transparent px-4 py-4 md:px-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl md:text-3xl font-bold text-red-600">StreamFlix</h1>
            <nav className="hidden md:flex gap-6">
              <a href="#" className="hover:text-gray-300 transition">Home</a>
              <a href="#" className="hover:text-gray-300 transition">TV Shows</a>
              <a href="#" className="hover:text-gray-300 transition">Movies</a>
              <a href="#" className="hover:text-gray-300 transition">New & Popular</a>
              <a href="#" className="hover:text-gray-300 transition">My List</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-black/50 border border-gray-700 rounded px-10 py-2 text-sm focus:outline-none focus:border-white transition"
              />
            </div>
            <Bell className="w-6 h-6 cursor-pointer hover:text-gray-300 transition" />
            <User className="w-6 h-6 cursor-pointer hover:text-gray-300 transition" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-[90vh]">
        <div className="absolute inset-0">
          <img
            src={selectedVideo.thumbnail}
            alt={selectedVideo.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="relative h-full flex items-center px-4 md:px-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">{selectedVideo.title}</h2>
            <div className="flex gap-4 mb-4 text-sm md:text-base">
              <span className="text-green-500 font-semibold">98% Match</span>
              <span>{selectedVideo.year}</span>
              <span className="border border-gray-400 px-2">{selectedVideo.rating}</span>
              <span>{selectedVideo.duration}</span>
            </div>
            <p className="text-lg mb-6 text-gray-300 max-w-xl">
              An epic adventure that takes you beyond imagination. Experience stunning visuals and compelling storytelling that will keep you on the edge of your seat.
            </p>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-semibold hover:bg-gray-200 transition">
                <Play className="w-6 h-6 fill-current" />
                Play
              </button>
              <button className="flex items-center gap-2 bg-gray-500/70 px-8 py-3 rounded font-semibold hover:bg-gray-500/90 transition">
                <Info className="w-6 h-6" />
                More Info
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <div className="px-4 md:px-12 py-4 flex gap-4 overflow-x-auto">
        {categories.map((category) => (
          <button
            key={category}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full whitespace-nowrap transition"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Trending Now */}
      <section className="px-4 md:px-12 py-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold">Trending Now</h3>
          <div className="flex gap-2">
            <button
              onClick={() => scrollRow('left', 'trending-row')}
              className="p-2 bg-gray-800/50 hover:bg-gray-800 rounded-full transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scrollRow('right', 'trending-row')}
              className="p-2 bg-gray-800/50 hover:bg-gray-800 rounded-full transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        <div
          id="trending-row"
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.slice(0, 6).map((video) => (
            <div
              key={video.id}
              className="flex-none w-64 md:w-80 cursor-pointer group"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-40 md:h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="w-12 h-12 fill-white" />
                </div>
              </div>
              <h4 className="mt-2 font-semibold">{video.title}</h4>
              <div className="flex gap-2 text-sm text-gray-400">
                <span>{video.category}</span>
                <span>•</span>
                <span>{video.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular on StreamFlix */}
      <section className="px-4 md:px-12 py-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold">Popular on StreamFlix</h3>
          <div className="flex gap-2">
            <button
              onClick={() => scrollRow('left', 'popular-row')}
              className="p-2 bg-gray-800/50 hover:bg-gray-800 rounded-full transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scrollRow('right', 'popular-row')}
              className="p-2 bg-gray-800/50 hover:bg-gray-800 rounded-full transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        <div
          id="popular-row"
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.slice(6).map((video) => (
            <div
              key={video.id}
              className="flex-none w-64 md:w-80 cursor-pointer group"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-40 md:h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="w-12 h-12 fill-white" />
                </div>
              </div>
              <h4 className="mt-2 font-semibold">{video.title}</h4>
              <div className="flex gap-2 text-sm text-gray-400">
                <span>{video.category}</span>
                <span>•</span>
                <span>{video.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Continue Watching */}
      <section className="px-4 md:px-12 py-8 pb-16">
        <h3 className="text-2xl font-bold mb-4">Continue Watching</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {videos.slice(0, 6).map((video) => (
            <div
              key={video.id}
              className="cursor-pointer group"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-32 md:h-36 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
                  <div
                    className="h-full bg-red-600"
                    style={{ width: `${Math.random() * 70 + 10}%` }}
                  />
                </div>
              </div>
              <h4 className="mt-2 text-sm font-semibold truncate">{video.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 px-4 md:px-12 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>&copy; 2024 StreamFlix. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
