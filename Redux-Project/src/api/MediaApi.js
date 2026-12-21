import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const COVERR_KEY = import.meta.env.VITE_COVERR_KEY
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY

export async function fetchPhotos(query,page=1,per_page=20) {
    const res = await axios.get(`https://api.unsplash.com/search/photos`, {
        params: {query,page,per_page},
        headers: {Authorization:`Client-ID ${UNSPLASH_KEY}`}
        }
    )
    console.log(res);
    return res.data
}

export async function fetchVideos(query,page=0,per_page=20) {
    const res = await axios.get(`https://api.coverr.co/videos?`, {
        params: {query, page, page_size:per_page, urls:true},
        headers: {'x-api-key': COVERR_KEY}
        }
    )
    console.log(res);
    return res.data
}

export async function fetchGIF(query,limit=20) {
    const res = await axios.get(`https://api.giphy.com/v1/gifs/search`, {
        params: {q:query, api_key:GIPHY_KEY,limit},
        
        }
    )
    console.log(res);
    return res.data
}