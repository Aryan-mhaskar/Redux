import { useDispatch } from "react-redux"
import { addCollection, addedToast } from "../features/CollectionSlice"

const ResultCard = ({ item }) => {

    const dispatch = useDispatch()

    const SavetoItem = (item) => {
        dispatch(addCollection(item))
        dispatch(addedToast())
    }
    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300">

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

            <div className="p-3">
                <h3 className="text-sm font-semibold text-gray-800 truncate">
                    {item.title || 'Untitled'}
                </h3>

                <span className="inline-block mt-2 px-3 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-full">
                    {item.type}
                </span>

                <div className="flex gap-2 mt-3">
                    <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center px-3 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100"
                    >
                        Open
                    </a>

                    <button
                        onClick={()=>{
                            SavetoItem(item)
                        }}
                        className="flex-1 text-center px-3 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:scale-90"
                    >
                        Save
                    </button>
                </div>
            </div>

        </div>
    )
}

export default ResultCard
