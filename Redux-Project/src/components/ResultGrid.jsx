import { useDispatch, useSelector } from "react-redux"
import { fetchGIF, fetchPhotos, fetchVideos } from "../api/MediaApi"
import { useEffect } from "react"
import { seterror, setresults, setloading } from "../features/SearchSlice"
import ResultCard from "./ResultCard"

const ResultGrid = () => {
    const dispatch = useDispatch()

    const { query, activeTab, results, loading, error } =
        useSelector((store) => store.search)

    const getData = async () => {
        if (!query || !query.trim()) return

        try {
            dispatch(setloading())

            let data = []

            if (activeTab === 'photos')  {
                let res = await fetchPhotos(query)
                
                data = res.results.map((items) => ({
                    id: items.id,
                    type: 'photo',
                    title: items.alt_description,
                    thumbnail: items.urls.small,
                    src: items.urls.full,
                    url:items.links.html
                }))
            }

            if (activeTab === 'Videos') {
                let res = await fetchVideos(query)
                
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
                let res = await fetchGIF(query)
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
    }, [query, activeTab])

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

        </div>
    )
}

export default ResultGrid
