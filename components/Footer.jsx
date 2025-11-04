export default function Footer() {
  return (
    <footer className="py-10 bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo */}
          <h2 className="text-2xl font-bold text-gray-900">
            Brand<span className="text-gray-500">Name</span>
          </h2>

          {/* Navigation */}
          <nav className="flex gap-6 text-gray-600 text-sm">
            <a href="#features" className="hover:text-gray-900 transition">Features</a>
            <a href="#pricing" className="hover:text-gray-900 transition">Pricing</a>
            <a href="#testimonials" className="hover:text-gray-900 transition">Testimonials</a>
            <a href="#contact" className="hover:text-gray-900 transition">Contact</a>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} BrandName. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
