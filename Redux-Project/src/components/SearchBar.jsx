import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { setQuery } from '../features/SearchSlice'

const SearchBar = () => {
    const [text, setText] = useState('')

    const dispatch = useDispatch()

    function submitHandler(e) {
        e.preventDefault()
        dispatch(setQuery(text.trim()))
        setText('')
    }

    

    return (
        <div>
            <form onSubmit={(e) => {
                submitHandler(e)
            }}
                className=''>

                <input className=''
                    value={text}
                    required
                    type="text"
                    onChange={(e) => {
                        setText(e.target.value)
                    }}
                    placeholder='Search Anything...' />

                <button className=''
                type='submit'>
                    Search
                </button>
            </form>
        </div>
    )
}

export default SearchBar
