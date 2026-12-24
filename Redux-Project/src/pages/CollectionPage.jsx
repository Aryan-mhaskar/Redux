
import { useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { Link } from 'react-router-dom'

const CollectionPage = () => {
    const collection = useSelector((state) => state.collection.item)

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-purple-50">

            {/* Header */}


            <div className="max-w-7xl mx-auto px-6 pt-12 pb-8">

                <div className="flex items-center gap-3 mb-3">

                    <div className="p-3 bg-indigo-100 rounded-xl">
                        <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4-7 4V5z" />
                        </svg>
                    </div>

                    <div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                            My Collection
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">
                            Your favorite photos, videos and GIFs in one place.
                        </p>
                    </div>

                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 w-auto shrink-0 px-6 py-3 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm shadow-md shadow-indigo-200 hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300 "
                    >
                        <svg
                            className="w-5 h-5 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 10.5L12 3l9 7.5M5 9v11h14V9M9 20v-6h6v6"
                            />
                        </svg>
                        HomePage
                    </Link>

                </div>

                <div className="mt-6 inline-flex items-center px-4 py-2 bg-white rounded-xl shadow-sm border border-gray-100">
                    <span className="text-sm text-gray-500">Total Saved:</span>
                    <span className="ml-2 text-indigo-600 font-bold">
                        {collection.length}
                    </span>
                </div>

            </div>

            {/* Collection Grid */}
            <div className="max-w-7xl mx-auto px-6 pb-12">

                {collection.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-2xl shadow-sm border border-gray-100">

                        <div className="p-5 bg-indigo-50 rounded-full mb-5">
                            <svg className="w-12 h-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4-7 4V5z" />
                            </svg>
                        </div>

                        <h2 className="text-xl font-bold text-gray-800">
                            Your collection is empty
                        </h2>

                        <p className="text-gray-500 mt-2 max-w-sm">
                            Start exploring and save your favorite photos, videos and GIFs here.
                        </p>

                    </div>
                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {collection.map((item) => (
                            <CollectionCard key={item.id} item={item} />
                        ))}
                    </div>

                )}

            </div>

        </div>
    )
}

export default CollectionPage
