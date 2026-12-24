import { useDispatch, useSelector } from "react-redux"
import { fetchGIF, fetchPhotos, fetchVideos } from "../api/MediaApi"
import { useEffect } from "react"
import { seterror, setresults, setloading, setPage } from "../features/SearchSlice"
import ResultCard from "./ResultCard"

const ResultGrid = () => {
    const dispatch = useDispatch()

    const { query, activeTab, results, loading, error, page } =
        useSelector((store) => store.search)

    const getData = async () => {
        if (!query || !query.trim()) return

        try {
            dispatch(setloading())

            let data = []

            if (activeTab === 'photos')  {
                let res = await fetchPhotos(query,page,20)
                
                data = res.results.map((items) => ({
                    id: items.id,
                    type: 'photo',
                    title: items.alt_description,
                    thumbnail: items.urls.small,
                    src: items.urls.regular,
                    url:items.links.html
                }))
            }

            if (activeTab === 'Videos') {
                let res = await fetchVideos(query, page - 1, 20)
                
                data = res.hits.map((items) => ({
                    id: items.id,
                    type: 'Video',
                    title: items.title,
                    thumbnail: items.poster,
                    src: items.urls.mp4_preview,
                    url:items.urls.mp4
                }))
            }

            if (activeTab === 'GIFS') {
                let res = await fetchGIF(query, (page - 1) * 20, 20)
                console.log(res.data);
                data = res.data.map((items) => ({
                    id: items.id,
                    type: 'GIFS',
                    title: items.title,
                    thumbnail: items.images.fixed_width_small.url,
                    src: items.images.preview_gif.url,
                    url:items.bitly_url
                }))
            }

            dispatch(setresults(data))

        } catch (err) {
            const message =
                err?.response?.data?.error ||
                err?.response?.data?.message ||
                err?.message ||
                "Something went wrong"

            dispatch(seterror(message))
        }
    }

    useEffect(() => {
        getData()
    }, [query, activeTab, page])

    const handleNext = () => {
        dispatch(setPage(page + 1))
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
     const handlePrevious = () => {
        if (page > 1) {
            dispatch(setPage(page - 1))
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto mt-10 p-5 text-center bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-600 font-medium">{error}</p>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">

            {results.length === 0 ? (
                <div className="text-center py-20">
                    <h2 className="text-2xl font-bold text-gray-700">
                        No Results Found
                    </h2>
                    <p className="text-gray-400 mt-2">
                        Try searching for something else.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {results.map((item) => (
                        <div
                            key={item.id}
                            className="overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <ResultCard item={item} />
                        </div>
                    ))}
                </div>
            )}
            
            {/* Pagination Buttons */}
            {results.length > 0 && (
                <div className="flex justify-center items-center gap-5 mt-12">

                    <button
                        onClick={handlePrevious}
                        disabled={page === 1}
                        className="px-6 py-3 rounded-xl font-semibold text-sm bg-white text-gray-700 border border-gray-200 shadow-sm hover:bg-gray-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        ← Previous
                    </button>

                    <span className="font-semibold text-gray-700">
                        Page {page}
                    </span>

                    <button
                        onClick={handleNext}
                        disabled={results.length < 20}
                        className="px-6 py-3 rounded-xl font-semibold text-sm bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Next →
                    </button>

                </div>
            )}


        </div>
    )
}

export default ResultGrid
