import ResultGrid from "../components/ResultGrid"
import SearchBar from "../components/SearchBar"
import Tabs from "../components/Tabs"
import Navbar from "../components/Navbar"

const HomePage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-purple-50">

      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <header className="text-center pt-12 pb-6 px-4">

        <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
          Explore Creative Media
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900">
          Discover
          <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {" "}Inspiration
          </span>
        </h1>

        <p className="mt-4 text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
          Search and explore beautiful photos, amazing videos, and fun GIFs
          all in one place.
        </p>

      </header>

      {/* Search Bar */}
      <main>
        <SearchBar />
        <Tabs />
        <ResultGrid />
      </main>

      {/* Footer */}
      <footer className="text-center py-8 mt-12 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          Made with ❤️ using React, Redux Toolkit and Tailwind CSS
        </p>
      </footer>

    </div>
  )
}

export default HomePage