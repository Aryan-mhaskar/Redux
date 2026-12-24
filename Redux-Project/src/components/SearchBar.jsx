
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setActiveTab, setQuery } from '../features/SearchSlice'

const SearchBar = () => {
    const [text, setText] = useState('')
    const dispatch = useDispatch()

    function submitHandler(e) {
        e.preventDefault()

        if (!text.trim()) return
        
        dispatch(setActiveTab('photos'))

        dispatch(setQuery(text.trim()))
        setText('')
    }

    return (
        <div className="w-full max-w-3xl mx-auto px-4 my-10">

            <form
                onSubmit={submitHandler}
                className="flex items-center gap-3 p-2 bg-white rounded-2xl border border-gray-200 shadow-lg shadow-indigo-100/50 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100 transition-all duration-300"
            >

                {/* Search Icon */}
                <div className="pl-3 text-indigo-500">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-4-4" />
                    </svg>
                </div>

                {/* Input */}
                <input
                    value={text}
                    required
                    type="text"
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Search photos, videos, GIFs..."
                    className="flex-1 min-w-0 py-3 bg-transparent text-gray-800 placeholder-gray-400 outline-none text-sm sm:text-base"
                />

                {/* Clear Button */}
                {text && (
                    <button
                        type="button"
                        onClick={() => setText('')}
                        className="text-gray-400 hover:text-red-500 text-2xl px-1 transition"
                    >
                        ×
                    </button>
                )}

                {/* Search Button */}
                <button
                    type="submit"
                    className="flex items-center gap-2 px-5 sm:px-7 py-3 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg hover:shadow-indigo-200 active:scale-95 transition-all duration-300"
                >
                    <span>Search</span>
                    <span className="text-lg">→</span>
                </button>

            </form>

        </div>
    )
}

export default SearchBar
