
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../features/SearchSlice'

const Tabs = () => {
    const dispatch = useDispatch()
    const activeTab = useSelector((state) => state.search.activeTab)

    const tabs = ['photos', 'Videos', 'GIFS']

    return (
        <div className="flex justify-center items-center gap-3 my-8 px-4">

            {tabs.map((elem, idx) => {
                return (
                    <button
                        key={idx}
                        onClick={() => dispatch(setActiveTab(elem))}
                        className={`
                            px-6 py-3 rounded-xl font-semibold text-sm sm:text-base
                            transition-all duration-300 ease-in-out
                            border
                            ${activeTab === elem
                                ? 'bg-linear-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-lg shadow-indigo-200 scale-105'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50'
                            }
                        `}
                    >
                        {elem}
                    </button>
                )
            })}

        </div>
    )
}

export default Tabs
