import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import product1Img from "../assets/mixed blue java print.jpg";
import product2Img from "../assets/button up of shirt with orange java.jpg";
import product3Img from "../assets/flowing blue java print image.jpg";
import product4Img from "../assets/red java print.jpg";
import product5Img from "../assets/bw jaa.jpg";

const Collection = () => {
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.8 } },
    exit: { opacity: 0 }
  };

  const products = [
    { id: 1, name: "The Nomad Kimono", price: 185, img: product2Img, desc: "Heavyweight cotton, artisanal java print accents.", tag: "PRINTS" },
    { id: 2, name: "Sahara Utility Vest", price: 140, img: product3Img, desc: "8-pocket canvas construction for the modern nomad.", tag: "BASICS", badge: "NEW" },
    { id: 3, name: "Zuri Trousers", price: 210, img: product1Img, desc: "Batik print on organic cotton. Wide-leg silhouette.", tag: "PRINTS" },
    { id: 4, name: "Heritage Shawl", price: 320, img: product4Img, desc: "Limited release piece woven by collective elders.", tag: "LIMITED", badge: "RARE" },
    { id: 5, name: "The Atelier Shirt", price: 125, img: product5Img, desc: "Crisp poplin with gold hand-stitch details.", tag: "BASICS" }
  ];

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-background text-on-surface font-body-md overflow-x-hidden relative"
    >
      <main className="pt-32 pb-32 relative z-10">
        {/* Hero Section */}
        <section className="px-margin-mobile md:px-margin-desktop mb-24 relative">
          <div className="flex flex-col md:flex-row items-end gap-16">
            <div className="md:w-1/2 space-y-8">
              <motion.h2 
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="font-display-lg text-[12vw] md:text-display-lg text-primary leading-none tracking-tighter"
              >
                Wear Your <br /><span className="italic font-normal">Ancestry.</span>
              </motion.h2>
              <p className="font-body-lg text-lg md:text-body-lg text-on-surface-variant max-w-md leading-relaxed">
                Our latest drop blends traditional mudcloth motifs with high-fashion tailoring. Hand-stitched in the heart of the continent for the global citizen.
              </p>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="md:w-1/2 relative group"
            >
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-dashed border-outline-variant -z-10 transform group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-700"></div>
              <div className="relative overflow-hidden border-4 border-on-surface shadow-2xl">
                <img className="w-full h-[550px] object-cover grayscale-0 hover:grayscale-[0.5] transition-all duration-1000 scale-105 group-hover:scale-100" alt="Collections Hero" src={product1Img} />
                <div className="absolute bottom-8 -right-4 bg-tertiary-container text-on-tertiary-container px-8 py-4 transform rotate-3 shadow-2xl border border-on-tertiary-container/20">
                  <span className="font-label-caps text-xs tracking-[0.3em] uppercase font-bold">SEASON 04 / &apos;24</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="px-margin-mobile md:px-margin-desktop mb-24">
          <div className="flex flex-wrap gap-10 items-baseline border-b-2 border-outline-variant/30 pb-6">
            <span className="font-label-caps text-[10px] text-outline uppercase tracking-[0.5em]">Filter By:</span>
            {["All Works", "Prints", "Basics", "Limited"].map((filter, i) => (
              <button 
                key={i} 
                className={`font-subheading text-xl tab-hand-drawn uppercase tracking-tight ${i === 0 ? 'active text-primary' : 'text-on-surface-variant hover:text-primary transition-colors'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        {/* Product Scrapbook Grid */}
        <section className="px-margin-mobile md:px-margin-desktop">
          <div className="scrapbook-grid">
            {products.map((product, i) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`col-span-12 md:col-span-6 lg:col-span-4 mb-20 ${i % 3 === 1 ? 'lg:mt-32' : ''}`}
              >
                <div className="relative group">
                  {/* African-pattern Frame */}
                  <div className="absolute -inset-4 mudcloth-pattern opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-lg"></div>
                  
                  <div className="relative bg-surface p-6 transform hover:rotate-1 transition-all duration-500 shadow-lg group-hover:shadow-2xl border border-outline-variant/10">
                    <div className="aspect-[3/4] overflow-hidden mb-8 border-2 border-on-surface relative">
                      <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={product.name} src={product.img} />
                      {product.badge && (
                        <div className="absolute top-4 right-4 bg-primary text-surface px-4 py-1 font-label-caps text-[10px] tracking-widest shadow-xl">
                          {product.badge}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-on-surface/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-8 text-center space-y-4">
                         <p className="font-body-md text-surface text-sm leading-relaxed">{product.desc}</p>
                         <div className="h-[1px] w-12 bg-primary"></div>
                         <span className="font-label-caps text-[10px] text-surface tracking-widest uppercase">{product.tag}</span>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-headline-lg text-2xl text-on-surface group-hover:text-primary transition-colors leading-none uppercase tracking-tighter">{product.name}</h3>
                        <span className="font-display-lg text-2xl font-black text-primary">${product.price}</span>
                      </div>
                      
                      <div className="pt-4">
                        <a 
                          className="inline-block w-full text-center bg-on-surface text-surface py-5 font-label-caps text-xs tracking-[0.2em] uppercase hover:bg-primary transition-all duration-300 border-r-4 border-b-4 border-tertiary shadow-xl hover:translate-x-1 hover:translate-y-1" 
                          href={`https://wa.me/263775071803?text=Hello%20Java%20Haus,%20I%20would%20like%20to%20order%20the%20${encodeURIComponent(product.name)}.`}
                        >
                          Order on WhatsApp
                        </a>
                      </div>
                    </div>
                    
                    {/* Floating Decorative Icon */}
                    <div className="absolute -bottom-6 -left-6 text-tertiary-container opacity-0 group-hover:opacity-30 transition-opacity duration-500 rotate-12">
                       <span className="material-symbols-outlined text-6xl">content_cut</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Section Break Motif */}
            <div className="col-span-12 py-20 flex justify-center items-center">
              <div className="w-full h-[2px] bg-outline-variant/20 flex justify-center items-center relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="bg-background px-12 relative z-10"
                >
                  <span className="material-symbols-outlined text-primary text-5xl">content_cut</span>
                </motion.div>
                <div className="absolute inset-0 mudcloth-pattern opacity-5 h-2 top-1/2 -translate-y-1/2"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Stitched Box */}
        <section className="px-margin-mobile md:px-margin-desktop mt-40">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-on-surface text-surface py-24 px-10 md:px-24 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-80 h-full mudcloth-pattern opacity-10 rotate-12"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 text-primary opacity-5">
               <span className="material-symbols-outlined text-[400px]">auto_awesome</span>
            </div>
            
            <div className="max-w-3xl relative z-10 space-y-10">
              <h2 className="font-display-lg text-6xl md:text-display-lg leading-[0.85] uppercase tracking-tighter">Join <br /><span className="italic text-primary-fixed">the Haus.</span></h2>
              <p className="font-body-lg text-xl md:text-body-lg text-surface-variant/80 max-w-xl leading-relaxed">Sign up to get early access to limited collections and invitations to our secret atelier pop-ups in Harare and beyond.</p>
              <form className="flex flex-col md:flex-row gap-6 max-w-2xl" onSubmit={(e) => e.preventDefault()}>
                <input 
                  className="bg-transparent border-0 border-b-2 border-outline-variant/30 text-surface font-label-caps text-sm placeholder:text-outline-variant/50 focus:ring-0 focus:border-primary w-full py-6 uppercase tracking-widest" 
                  placeholder="YOUR EMAIL ADDRESS" 
                  type="email" 
                />
                <button className="bg-primary text-on-primary px-12 py-6 font-label-caps text-xs tracking-widest uppercase hover:bg-tertiary transition-colors whitespace-nowrap shadow-xl">
                  Subscribe
                </button>
              </form>
            </div>
          </motion.div>
        </section>
      </main>
      
      {/* Background Motifs */}
      <div className="absolute top-[30%] -left-20 pointer-events-none opacity-5 -z-0">
         <span className="material-symbols-outlined text-[500px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
      </div>
    </motion.div>
  );
};

export default Collection;
