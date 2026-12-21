import { fetchPhotos, fetchVideos } from "./api/MediaApi"

const App = () => {
  async function getPhotos() {
        try {
            const data = await fetchPhotos('cat')
            console.log("Photos:", data.results)
        } catch (error) {
            console.error("Error fetching photos:", error.response?.data || error.message)
        }
    }

  async function getVideos() {
        const data = await fetchVideos("nature")
        console.log("Videos:", data.hits)
    }

  return (
    <div>
      <button onClick={getPhotos}>Get Photos</button>
      <button onClick={getVideos}>Get Videos</button>
    </div>
  )
}

export default App
