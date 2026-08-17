export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-cream/70 pt-16 pb-8 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 mb-12">
        <div>
          <p className="font-display text-xl text-cream mb-1">ADVAITAM</p>
          <p className="text-[9px] tracking-widest2 mb-4">BUILDING DESTINATIONS</p>
          <p className="text-xs leading-relaxed mb-4">
            Building nature-inspired luxury destinations that create lasting value for generations.
          </p>
          <div className="flex gap-3 text-sm">
            <span>◎</span><span>f</span><span>in</span><span>▶</span>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4 text-cream/50">Quick Links</p>
          <ul className="space-y-2 text-xs">
            <li>About Us</li><li>Why Advaitam</li><li>Destination</li><li>Contact</li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-cream/50">Projects</p>
          <ul className="space-y-2 text-xs">
            <li>Advaitam 17</li><li>Advaitam Enclave</li><li>Advaitam Resorts</li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-cream/50">Contact</p>
          <ul className="space-y-2 text-xs">
            <li>+91 9999 999 999</li>
            <li>info@advaitam.com</li>
            <li>Jim Corbett, Uttarakhand</li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-cream/10 pt-6 flex flex-col md:flex-row justify-between text-[11px] text-cream/40 gap-2">
        <p>© {new Date().getFullYear()} Advaitam. All Rights Reserved.</p>
        <div className="flex gap-6">
          <span>Privacy Policy</span>
          <span>Terms &amp; Conditions</span>
        </div>
      </div>
    </footer>
  );
}
