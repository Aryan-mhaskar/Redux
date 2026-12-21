import { fetchGIF, fetchPhotos, fetchVideos } from "./api/MediaApi"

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

  async function getGIF() {
        const data = await fetchGIF("nature")
        console.log("GIFS : ", data.data)
    }

  return (
    <div>
      <button onClick={getPhotos}>Get Photos</button>
      <button onClick={getVideos}>Get Videos</button>
      <button onClick={getGIF}>Get GIFS</button>
    </div>
  )
}

export default App
