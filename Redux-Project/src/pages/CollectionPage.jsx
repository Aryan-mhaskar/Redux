
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { Link } from 'react-router-dom'
import { clearCollection } from '../features/CollectionSlice'

const CollectionPage = () => {
    const collection = useSelector((state) => state.collection.item)
    const dispatch = useDispatch()

    const handleClear = () => {
        if (collection.length === 0) return
        dispatch(clearCollection())
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-purple-50">

            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-20">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">

                    <Link to="/" className="text-2xl font-extrabold tracking-tight">
                        <span className="text-indigo-600">Media</span>
                        <span className="text-gray-900">Hub</span>
                    </Link>

                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm shadow-md shadow-indigo-200 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M3 10.5L12 3l9 7.5M5 9v11h14V9M9 20v-6h6v6" />
                        </svg>
                        Home
                    </Link>

                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-5 sm:px-8 py-12">

                {/* Page Heading */}
                <div className="mb-10">

                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-5">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                        Your Personal Library
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                        My <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Collection</span>
                    </h1>

                    <p className="mt-3 text-gray-500 text-base sm:text-lg">
                        All your favorite photos, videos and GIFs in one place.
                    </p>

                </div>

                {/* Collection Stats and Clear Button */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">

                    <div className="flex items-center gap-3 px-5 py-4 bg-white rounded-2xl border border-gray-100 shadow-sm">

                        <div className="p-3 bg-indigo-100 rounded-xl">
                            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4-7 4V5z" />
                            </svg>
                        </div>

                        <div>
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Total Saved
                            </p>
                            <p className="text-2xl font-bold text-gray-900">
                                {collection.length}
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={handleClear}
                        disabled={collection.length === 0}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-red-500 to-rose-600 text-white text-sm font-semibold shadow-md shadow-red-200 hover:from-red-600 hover:to-rose-700 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-md"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4h6v3M4 7h16" />
                        </svg>
                        Clear Collection
                    </button>

                </div>

                {/* Collection Grid */}
                {collection.length === 0 ? (

                    <div className="flex flex-col items-center justify-center text-center py-24 px-5 bg-white/80 rounded-3xl border border-gray-100 shadow-sm">

                        <div className="w-24 h-24 flex items-center justify-center bg-indigo-50 rounded-full mb-6">
                            <svg className="w-12 h-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4-7 4V5z" />
                            </svg>
                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            Your collection is empty
                        </h2>

                        <p className="text-gray-500 mt-3 max-w-md leading-relaxed">
                            You haven't saved anything yet. Explore our media library and add your favorite photos, videos and GIFs.
                        </p>

                        <Link
                            to="/"
                            className="mt-7 inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                        >
                            Explore Media →
                        </Link>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                        {collection.map((item) => (
                            <CollectionCard
                                key={`${item.type}-${item.id}`}
                                item={item}
                            />
                        ))}

                    </div>

                )}

            </main>

            {/* Footer */}
            <footer className="border-t border-gray-200 bg-white/60 mt-12">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 text-center">
                    <p className="text-sm text-gray-500">
                        Made with ❤️ using React, Redux Toolkit and Tailwind CSS
                    </p>
                </div>
            </footer>

        </div>
    )
}

export default CollectionPage
