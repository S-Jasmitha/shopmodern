import { Shield, Truck, RotateCcw, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="main-footer" className="mt-auto border-t border-neutral-200 bg-white">
      {/* Guarantees Pitch */}
      <div className="border-b border-neutral-100 bg-neutral-50/50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-neutral-100 text-neutral-800">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">Worldwide Transport</h4>
                <p className="text-[11px] text-neutral-500 mt-0.5">Complementary delivery on premium orders.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-neutral-100 text-neutral-800">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">30-Day Satisfaction</h4>
                <p className="text-[11px] text-neutral-500 mt-0.5">Complimentary, hassle-free returns and exchanges.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-neutral-100 text-neutral-800">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">Secured Protocols</h4>
                <p className="text-[11px] text-neutral-500 mt-0.5">Advanced AES-256 encrypted checkout routing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-neutral-900">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold">
              Shop<span className="font-light text-neutral-500">Modern</span>
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Curating exceptional engineering, physical minimalism, and lifestyle solutions. Crafted to perfection.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">Modular Collections</h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li><button className="hover:text-black transition-colors">Acoustics & Audio</button></li>
              <li><button className="hover:text-black transition-colors">Smart Living Hubs</button></li>
              <li><button className="hover:text-black transition-colors">Minimal Tech Gears</button></li>
              <li><button className="hover:text-black transition-colors">Modern Ergonomics</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">Enterprise Resources</h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li><button className="hover:text-black transition-colors">Manager Dashboard</button></li>
              <li><button className="hover:text-black transition-colors">Inventory Logistics</button></li>
              <li><button className="hover:text-black transition-colors">Corporate Affiliations</button></li>
              <li><button className="hover:text-black transition-colors">API Documentation</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">Secure Transactions</h4>
            <p className="text-xs text-neutral-500 mb-3 leading-relaxed">We employ leading integrations to support swift, secure purchases.</p>
            <div className="flex items-center gap-3">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgXEwc8UTaPw9XS3HMlVjZ8zN1ozEHfAfKiElHIttwlTlL7Mx2K16y_-lDD2lZNEDgDxQWRK_O6bfjCDKHx7EqNr2uR0JUF1Jj7eIsd6HqCcmxKlANuPFMBwHcm_qk95M0Kbi3m9gHMyDHUByjW3XDTNzOOykJ-BENiD9arXmag5zmMDoFfRh2Z1h4xF8ojT3fmhFI9GepoVuhEOqNr3Rlcs6U3hqHaRNqBQFA-7ZipUZdQuQ5bK2Um6nbclAXQhNrF8XoaBzupY"
                alt="Visa Card"
                referrerPolicy="no-referrer"
                className="h-6 w-auto object-contain select-none bg-neutral-50 p-0.5 rounded border border-neutral-100"
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIUv20jOinLRXDyMoXT44_n7090dJzcc3Jg5flrbziFM9KAqhnZljDjzHjAAjRNuECuTHkmUsGn19JmLxyh6n8VLG7yzIUz7owChkQ4PTrnVhoGS45zPf4eqMN2iRuiCBaPvLXVlFjGzhQRdlAJVMWtVuOakvwmtzSptJVf8as6GcPvTzivG3D9ZGNY94BmYmbcelf1uQ5ir3v101L3Qj9PwX6vLeXZTNc9XBqJmGRJf3zv_S_gMsM67tUdEDjLkqTdIBys-xBIBs"
                alt="Mastercard"
                referrerPolicy="no-referrer"
                className="h-6 w-auto object-contain select-none bg-neutral-50 p-0.5 rounded border border-neutral-100"
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTrVJyOhg-7_wmxIUJOXA07i_ktjR8VC4hYAz6xM-RPFHCfJXXPxbE-jOu0m3EZ1wVBjkD7EiiAJKAZ2ZCzijciRHhMtPFvw0-lcGW9jY0wL94RmhDS-sRCEKH98CaiuBCJeiGns8jTXIDLW5tQxvvLRJMp8Y1tuNONhLsu_c7ssZrvyJJnx4dgFfdejzT71ba4XpPBulzawiPLJS_iqwto4l62R-rTnrH8HacPH5jtxEv__Gi8NYAS_rc6cXlvqxi24p2BAl4DbU"
                alt="Paypal"
                referrerPolicy="no-referrer"
                className="h-6 w-auto object-contain select-none bg-neutral-50 p-0.5 rounded border border-neutral-100"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-100 pt-8 sm:flex-row text-xs text-neutral-400">
          <p>© 2026 ShopModern Curator Services. Under strict preview licensing.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-400 fill-current" /> in Portland, OR
          </p>
        </div>
      </div>
    </footer>
  );
}
