
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="w-full bg-white shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="text-2xl font-extrabold tracking-tight">
                    <span className="text-indigo-600">Media</span>
                    <span className="text-gray-800">Hub</span>
                </Link>

                {/* Collection Button */}
                <Link
                    to="/collection"
                    className="flex items-center gap-2 px-5 py-2.5 w-32 justify-center rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300"
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4-7 4V5z"
                        />
                    </svg>

                    Collection
                </Link>

            </div>
        </nav>
    )
}

export default Navbar
