import { useSelector } from "react-redux"
import { fetchGIF, fetchPhotos, fetchVideos } from "../api/MediaApi"
import { useEffect } from "react"

const ResultGrid = () => {
    const { query, activeTab, results, loading, error } = useSelector((store) => store.search)

    const getData = async () => {
        console.log(query);
        
        if (!query || !query.trim()) {
            console.log("Please enter a search keyword")
            return
        }
        try {
            let data
            if (activeTab == 'Photos') {
                let res = await fetchPhotos(query)
                data = res.results.map((items)=>({
                    id:items.id,
                    type:'photo',
                    title:items.alt_description,
                    thumbnail:items.urls.small,
                    src:items.urls.full
                }))
            }
            if (activeTab == 'Videos') {
                let res = await fetchVideos(query)
                data = res.hits
            }
            if (activeTab == 'GIFS') {
                let res = await fetchGIF(query)
                data = res.data
            }
            console.log(data);
            
        }
        catch(err){
            console.log(error.response?.data || error.message);
        }
    }

    useEffect(() => {
      getData()
    }, [query,activeTab])
    
    return (
        <div>
            <button>Get Data</button>
        </div>
    )
}

export default ResultGrid
