const exploreLinks = ["Design", "Development", "Lifestyle", "Productivity"];
const companyLinks = ["About Us", "Careers", "Support"];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 px-6 py-10 md:py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 font-bold text-gray-900 text-base mb-3">
            <span className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
              {" "}
              L
            </span>
            Lumina
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            A digital publication dedicated to the craft of writing and the art
            of storytelling.
          </p>
        </div>

     {/* Explore */}
     <div>
      <h4 className="font-semibold text-gray-800 mb-3 text-sm">Explore</h4>
       <ul className="space-y-2">
         {exploreLinks.map((link) => (
           <li key={link}>
            <a
               href="#"
               className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
            >
            {link}
          </a>
        </li>
      ))}
      </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-3 text-sm">Company</h4>
          <ul className="space-y-2">
            {companyLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
        <p>© 2026 Lumina Blog. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-gray-700 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-gray-700 transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
