import { Globe } from 'lucide-react';

const FOOTER_LINKS = {
  Support: [
    'Help Centre',
    'AirCover',
    'Anti-discrimination',
    'Disability support',
    'Cancellation options',
    'Report neighbourhood concern',
  ],
  Hosting: [
    'Airbnb your home',
    'AirCover for Hosts',
    'Hosting resources',
    'Community forum',
    'Hosting responsibly',
    'Airbnb-friendly apartments',
  ],
  Airbnb: [
    'Newsroom',
    'New features',
    'Careers',
    'Investors',
    'Gift cards',
    'Airbnb.org emergency stays',
  ],
};

export default function Footer() {
  return (
    <footer
      className="bg-gray-50 border-t border-gray-200 mt-auto"
      role="contentinfo"
    >
      {/* Main links grid */}
      <div className="mx-auto max-w-[1400px] px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">{section}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-600 hover:text-gray-900 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] rounded"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-[1400px] px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: copyright + legal links */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
            <span>© 2025 Airbnb, Inc.</span>
            <span className="hidden sm:inline text-gray-300">·</span>
            {['Privacy', 'Terms', 'Sitemap', 'Company details'].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:text-gray-900 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] rounded"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right: language + currency */}
          <div className="flex items-center gap-4 text-sm font-medium text-gray-700">
            <button
              className="flex items-center gap-1.5 hover:text-gray-900 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] rounded"
              aria-label="Change language"
            >
              <Globe className="w-4 h-4" />
              English (IN)
            </button>
            <button
              className="hover:text-gray-900 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] rounded"
              aria-label="Change currency"
            >
              ₹ INR
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
