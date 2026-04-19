export function Footer() {
  return (
    <footer className="bg-charcoal-900 border-t border-charcoal-800 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-serif text-2xl font-semibold tracking-wider text-nude-100">
            FARHAT'S
          </span>
          <span className="text-[10px] tracking-[0.2em] text-gold-500 uppercase">
            Beauty Studio
          </span>
        </div>
        
        <div className="flex gap-6 text-sm text-nude-400">
          <a href="#services" className="hover:text-gold-500 transition-colors">Services</a>
          <a href="#packages" className="hover:text-gold-500 transition-colors">Packages</a>
          <a href="#about" className="hover:text-gold-500 transition-colors">About</a>
          <a href="#contact" className="hover:text-gold-500 transition-colors">Contact</a>
          <a 
            href="https://www.facebook.com/people/Ballys-Beauty-Saloon/100063657173528/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-gold-500 transition-colors"
          >
            Facebook
          </a>
        </div>
        
        <div className="text-xs text-nude-500">
          &copy; {new Date().getFullYear()} Farhat Beauty Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
