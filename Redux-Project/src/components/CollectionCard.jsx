import { useDispatch } from "react-redux"
import { removeCollection, removeToast } from "../features/CollectionSlice"

const CollectionCard = ({ item }) => {
    let dispatch = useDispatch()

    const removeCard = () => {
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }

    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

            {item.type === 'photo' && (
                <img
                    src={item.src}
                    alt={item.title || 'Photo'}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                />
            )}

            {item.type === 'Video' && (
                <video
                    src={item.src}
                    poster={item.thumbnail}
                    controls
                    className="w-full h-64 object-cover"
                />
            )}

            {item.type === 'GIFS' && (
                <img
                    src={item.src}
                    alt={item.title || 'GIF'}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                />
            )}

            <div className="p-4">

                <h3 className="text-sm font-semibold text-gray-800 truncate">
                    {item.title || 'Untitled'}
                </h3>

                <span className="inline-block mt-2 px-3 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-full">
                    {item.type}
                </span>

                <div className="flex gap-2 mt-4">

                    <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center px-3 py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition"
                    >
                        Open ↗
                    </a>

                    <button
                        onClick={() => {
                            removeCard(item)
                        }}
                        className="flex-1 px-3 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 active:scale-95 transition"
                    >
                        Remove
                    </button>

                </div>
            </div>

        </div>
    )
}

export default CollectionCard
