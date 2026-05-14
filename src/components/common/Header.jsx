import { Link, NavLink } from "react-router-dom";
import logoImg from "../../assets/company logo on red textured backround.jpg";

const Header = () => {
  const linkClasses = ({ isActive }) => 
    `font-label-caps text-label-caps px-4 py-2 transition-all duration-300 border-b-2 ${
      isActive ? "text-primary border-primary" : "text-on-surface-variant border-transparent hover:text-primary"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-sm border-b-2 border-dashed border-outline flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 md:py-6">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-primary">
          <span className="material-symbols-outlined text-2xl cursor-pointer">menu</span>
        </button>
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 md:w-12 md:h-12 overflow-hidden border border-primary rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-sm">
            <img src={logoImg} alt="Java Haus Logo" className="w-full h-full object-cover scale-110" />
          </div>
          <span className="font-headline-lg text-xl md:text-2xl text-primary tracking-tighter uppercase">
            JAVA HAUS
          </span>
        </Link>
      </div>
      
      <nav className="hidden md:flex items-center gap-4">
        <NavLink to="/" className={linkClasses} end>
          Home
        </NavLink>
        <NavLink to="/collection" className={linkClasses}>
          The Collection
        </NavLink>
        <NavLink to="/contact" className={linkClasses}>
          Contact Us
        </NavLink>
      </nav>
      
      <div className="flex items-center gap-4">
        <button className="text-primary hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-2xl cursor-pointer">search</span>
        </button>
        <button className="relative group hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-primary text-2xl cursor-pointer">shopping_bag</span>
          <span className="absolute -top-1 -right-1 bg-primary text-surface text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
