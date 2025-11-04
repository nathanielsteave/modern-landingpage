export default function Navbar() {

    return (
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
            <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
                <h1 className="text-lg font-semibold tracking-tight text-gray-900">
                    ModernBrand
                </h1>

                <div className="hidden md:flex items-center gap-8 text-gray-700">
                    <a href="#" className="hover:text-gray-900 transition">Home</a>
                    <a href="#" className="hover:text-gray-900 transition">Features</a>
                    <a href="#" className="hover:text-gray-900 transition">Pricing</a>
                    <a href="#" className="hover:text-gray-900 transition">Contact</a>
                </div>

                <a
                    href="#"
                    className="hidden md:inline-block px-5 py-2 bg-gray-900 text-white rounded-md text-sm hover:bg-gray-800 transition"
                >
                    Get Started
                </a>
            </nav>
        </header>
    );
}
