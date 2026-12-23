import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../features/SearchSlice'

const Tabs = () => {
    const dispatch = useDispatch()
    const activeTab = useSelector((state) => state.search.activeTab)
    const Tabs = ['Photos', 'Videos', 'GIFS']

    return (
        <div className=''>

            {Tabs.map((elem, idx) => {
                return (
                    <button className={`${activeTab == elem ? "" : ""} `}
                        key={idx}
                        onClick={() => {
                            dispatch(setActiveTab(elem))
                        }}>
                        {elem}
                    </button>
                )
            })}
            
        </div>
    )
}

export default Tabs
