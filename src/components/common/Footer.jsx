const Footer = () => {
  return (
    <footer className="bg-on-surface text-surface py-16 px-margin-mobile md:px-margin-desktop border-t-4 border-double border-outline overflow-hidden relative">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-patchwork-gap relative z-10">
        <div className="space-y-8">
          <span className="font-headline-lg text-headline-lg text-surface-container-lowest uppercase tracking-tighter block">JAVA HAUS</span>
          <p className="font-body-md text-surface-variant max-w-xs leading-relaxed">
            © 2024 Java Haus. Hand-stitched for the future. From Harare with intention.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined cursor-pointer hover:text-primary-fixed transition-colors">language</span>
            <span className="material-symbols-outlined cursor-pointer hover:text-primary-fixed transition-colors">public</span>
            <span className="material-symbols-outlined cursor-pointer hover:text-primary-fixed transition-colors">share</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <h5 className="font-label-caps text-label-caps text-tertiary-fixed">NAVIGATE</h5>
            <ul className="space-y-2 font-body-md text-surface-variant">
              <li><a className="hover:text-primary-fixed transition-colors" href="#">The Atelier</a></li>
              <li><a className="hover:text-primary-fixed transition-colors" href="#">Sustainability</a></li>
              <li><a className="hover:text-primary-fixed transition-colors" href="#">Journal</a></li>
              <li><a className="hover:text-primary-fixed transition-colors" href="#">Stockists</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-label-caps text-label-caps text-tertiary-fixed">CRAFT</h5>
            <ul className="space-y-2 font-body-md text-surface-variant">
              <li><a className="hover:text-primary-fixed transition-colors" href="#">Care Guide</a></li>
              <li><a className="hover:text-primary-fixed transition-colors" href="#">Sizing Logic</a></li>
              <li><a className="hover:text-primary-fixed transition-colors" href="#">Terms of Craft</a></li>
              <li><a className="hover:text-primary-fixed transition-colors" href="#">Shipping</a></li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <h5 className="font-label-caps text-label-caps text-tertiary-fixed">STAY WOVEN</h5>
          <div className="relative">
            <input 
              className="w-full bg-transparent border-b-2 border-outline-variant py-2 font-label-caps text-label-caps focus:outline-none focus:border-primary-fixed text-surface placeholder:text-surface-variant/40" 
              placeholder="YOUR EMAIL" 
              type="email"
            />
            <button className="absolute right-0 bottom-2 text-primary-fixed hover:translate-x-1 transition-transform">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <p className="font-body-md text-surface-variant opacity-60">Join our newsletter to receive early access to limited capsules and stories from the heritage archive.</p>
        </div>
      </div>

      {/* Background Motif */}
      <div className="absolute top-0 right-0 w-64 h-full mudcloth-pattern opacity-5 pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
