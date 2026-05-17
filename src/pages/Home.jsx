import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImg from "../assets/flowing java clothe image.jpg";
import detailImg from "../assets/generic java print.jpg";
import storyImg from "../assets/image of java with the company logo.jpg";
import product1Img from "../assets/man in generic java shirt.jpg";
import product2Img from "../assets/man in java shirt 2.jpg";
import product3Img from "../assets/one gentleman in java print tshirt.jpg";

const Home = () => {
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.5 } }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-background text-on-surface font-body-md overflow-x-hidden relative"
    >
      <main className="pt-24 relative z-10">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] px-margin-mobile md:px-margin-desktop py-16 flex flex-col justify-center overflow-hidden">
          {/* Floating Patterns Background */}
          <div className="absolute inset-0 pointer-events-none opacity-5 overflow-hidden">
             <motion.div 
               animate={{ rotate: 360 }} 
               transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
               className="absolute -top-20 -right-20 w-[600px] h-[600px] mudcloth-pattern rounded-full"
             />
             <motion.div 
               animate={{ x: [0, 50, 0], y: [0, -30, 0] }} 
               transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-1/2 left-1/4 text-primary text-[200px] rotate-12 select-none"
             >
               <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
             </motion.div>
          </div>

          <div className="grid grid-cols-12 gap-gutter relative z-10">
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="col-span-12 md:col-span-7 flex flex-col justify-center items-start space-y-8"
            >
              <motion.span 
                variants={fadeInUp}
                className="font-label-caps text-[10px] md:text-label-caps text-primary border-2 border-dashed border-primary px-6 py-2 uppercase tracking-[0.4em] bg-surface/50 backdrop-blur-sm"
              >
                Collection 04: Harare Futurism
              </motion.span>
              
              <motion.h1 
                variants={fadeInUp}
                className="font-display-lg text-[15vw] md:text-display-lg text-on-surface leading-[0.85] max-w-2xl tracking-tighter"
              >
                Hand-Stitched <br /> 
                <span className="italic text-primary relative inline-block">
                  Ancestry
                  <svg className="absolute -bottom-4 left-0 w-full h-4 text-tertiary-container opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <motion.path 
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, delay: 1 }}
                      d="M0 5 Q 25 0, 50 5 T 100 5" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p 
                variants={fadeInUp}
                className="font-body-lg text-lg md:text-body-lg text-on-surface-variant max-w-md leading-relaxed"
              >
                A collision of Zimbabwean artisanal heritage and utilitarian silhouettes. Designed in Harare, crafted for the global vanguard.
              </motion.p>

              <motion.div variants={fadeInUp}>
                <Link to="/collection" className="bg-on-surface text-surface px-12 py-6 font-label-caps text-label-caps drop-border hover:translate-x-1 hover:translate-y-1 transition-all inline-block uppercase tracking-widest relative group overflow-hidden">
                  <span className="relative z-10">EXPLORE THE ATELIER</span>
                  <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </Link>
              </motion.div>
            </motion.div>

            <div className="col-span-12 md:col-span-5 relative mt-20 md:mt-0 h-[600px] lg:h-[700px]">
              {/* Patchwork Image Layout */}
              <motion.div 
                initial={{ opacity: 0, rotate: 10, scale: 0.9 }}
                animate={{ opacity: 1, rotate: 2, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="absolute top-0 right-0 w-[85%] h-[90%] z-20 overflow-hidden border-4 border-on-surface shadow-2xl"
              >
                <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Java Haus Hero 1" src={heroImg} />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, rotate: -20, x: -50 }}
                animate={{ opacity: 1, rotate: -6, x: 0 }}
                transition={{ duration: 1.2, delay: 0.6 }}
                className="absolute bottom-10 left-0 w-[55%] h-[60%] z-30 overflow-hidden border-4 border-primary drop-border shadow-2xl"
              >
                <img className="w-full h-full object-cover" alt="Java Haus Hero 2" src={detailImg} />
              </motion.div>

              {/* Doodle Accent */}
              <motion.div 
                animate={{ rotate: [0, 10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -top-10 -left-10 text-tertiary-container opacity-30 select-none z-10"
              >
                <span className="material-symbols-outlined text-[150px]" style={{ fontVariationSettings: "'FILL' 1" }}>content_cut</span>
              </motion.div>
            </div>
          </div>
          {/* Background Texture Layer */}
          <div className="absolute inset-0 mudcloth-pattern opacity-[0.07] pointer-events-none"></div>
        </section>

        {/* Brand Story */}
        <section className="bg-on-surface text-surface py-32 px-margin-mobile md:px-margin-desktop relative torn-edge-top torn-edge-bottom overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto text-center space-y-16 relative z-10"
          >
            <span className="font-label-caps text-label-caps text-primary-fixed tracking-[0.5em] block uppercase">OUR LINEAGE</span>
            
            <h2 className="font-headline-lg text-[8vw] md:text-headline-lg italic leading-[0.9] tracking-tighter">
              &quot;Java Haus is not just a brand; it&apos;s a living archive of <span className="text-primary-fixed">Zimbabwean resilience</span>.&quot;
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 text-left items-start">
              <div className="space-y-8">
                <p className="font-body-lg text-xl md:text-body-lg leading-relaxed text-surface-variant/80">
                  Rooted in the vibrant streets of Harare, we weave together the threads of Great Zimbabwe&apos;s architectural precision with the raw energy of modern Afrofuturism. Each piece is a conversation between the weaver&apos;s hands and the wearer&apos;s ambition.
                </p>
                <div className="p-8 border border-dashed border-outline-variant/30 bg-surface/5 relative group">
                   <div className="absolute inset-0 bg-primary/5 scale-0 group-hover:scale-100 transition-transform origin-left duration-500"></div>
                   <p className="font-body-md text-surface-variant italic relative z-10">
                     &quot;We use mud cloth not as a relic of the past, but as a blueprint for the future. Our designs are stitched with the intention of durability, both physical and cultural.&quot;
                   </p>
                </div>
              </div>

              <motion.div 
                whileHover={{ scale: 1.02, rotate: 1 }}
                className="border-2 border-dashed border-outline-variant p-4 md:p-10 relative bg-surface/5 backdrop-blur-md"
              >
                <div className="absolute -top-6 -right-6 bg-primary text-surface px-6 py-2 font-label-caps text-xs tracking-widest z-20 shadow-xl">EST. 2024</div>
                <div className="aspect-[4/5] w-full mb-8 overflow-hidden border-2 border-outline-variant/30">
                   <img src={storyImg} className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000" alt="Studio Story" />
                </div>
                <div className="flex items-center justify-between">
                   <span className="font-label-caps text-[10px] tracking-widest opacity-40 uppercase">Archival Document 001</span>
                   <span className="material-symbols-outlined text-primary-fixed">auto_awesome</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 mudcloth-pattern opacity-[0.03] pointer-events-none"></div>
        </section>

        {/* Featured Products */}
        <section className="py-32 px-margin-mobile md:px-margin-desktop bg-surface-container-low relative">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <motion.div {...fadeInUp}>
              <h3 className="font-headline-lg text-5xl md:text-headline-lg text-on-surface uppercase tracking-tighter leading-none">THE CURRENT EDIT</h3>
              <p className="font-body-md text-on-surface-variant mt-4 text-lg">Limited release capsules. Once gone, they belong to history.</p>
            </motion.div>
            <motion.div {...fadeInUp}>
              <Link className="font-label-caps text-label-caps text-primary border-b-2 border-primary pb-2 tracking-[0.2em] hover:tracking-[0.4em] transition-all uppercase" to="/collection">VIEW ALL PIECES</Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-patchwork-gap">
            {/* Product Card Component would be better here, but maintaining inline for clarity */}
            {[
              { img: product1Img, name: "RUIN-CORE HOODIE", price: "185", tag: "HAND-STITCHED CANVAS", mt: "" },
              { img: product2Img, name: "ATELIER TROUSERS", price: "220", tag: "WOVEN FIBER COTTON", mt: "md:mt-24", badge: "NEW" },
              { img: product3Img, name: "THE KRAAL JACKET", price: "275", tag: "UTILITARIAN INDIGO", mt: "" }
            ].map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`group relative bg-surface p-6 border-2 border-transparent hover:border-dashed hover:border-primary transition-all duration-500 shadow-sm hover:shadow-2xl ${p.mt}`}
              >
                <div className="aspect-[3/4] overflow-hidden mb-8 relative border border-outline-variant/20">
                  <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" alt={p.name} src={p.img} />
                  {p.badge && (
                    <div className="absolute top-4 right-4 bg-primary text-surface px-4 py-1 font-label-caps text-xs tracking-widest shadow-lg">
                      {p.badge}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-on-surface/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <a 
                      href={`https://wa.me/263775071803?text=Hello%20Java%20Haus,%20I%20would%20like%20to%20order%20the%20${encodeURIComponent(p.name)}.`}
                      className="bg-surface text-on-surface px-8 py-4 font-label-caps text-xs tracking-widest hover:bg-primary hover:text-surface transition-colors uppercase"
                    >
                      QUICK ADD
                    </a>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-subheading text-2xl text-on-surface uppercase tracking-tight group-hover:text-primary transition-colors">{p.name}</h4>
                    <p className="font-label-caps text-[10px] text-on-surface-variant tracking-[0.2em] mt-2 uppercase">{p.tag}</p>
                  </div>
                  <span className="font-display-lg text-2xl font-black text-primary">${p.price}</span>
                </div>
                {/* Decorative Doodle */}
                <div className="absolute -bottom-4 -right-4 w-12 h-12 text-tertiary opacity-0 group-hover:opacity-100 transition-opacity duration-500 rotate-12">
                   <span className="material-symbols-outlined text-4xl">edit</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Afrocentric Quote Banner */}
        <section className="py-32 px-margin-mobile md:px-margin-desktop overflow-hidden relative border-y-[8px] border-double border-outline bg-surface">
          <motion.div 
            animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -left-20 top-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none"
          >
            <span className="material-symbols-outlined text-[500px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </motion.div>
          
          <div className="relative z-10 text-center max-w-5xl mx-auto space-y-12">
            <motion.p 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="font-display-lg text-[7vw] md:text-display-lg text-primary leading-[0.9] font-black uppercase tracking-tighter"
            >
              &quot;We do not inherit the earth from our ancestors, we borrow it from our children.&quot;
            </motion.p>
            <div className="flex justify-center items-center gap-6">
              <div className="h-[2px] w-24 bg-on-surface opacity-20"></div>
              <span className="font-label-caps text-label-caps tracking-[0.5em] uppercase text-on-surface-variant">ZIMBABWEAN PROVERB</span>
              <div className="h-[2px] w-24 bg-on-surface opacity-20"></div>
            </div>
          </div>

          <motion.div 
            animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -right-20 -bottom-20 opacity-[0.05] pointer-events-none transform rotate-45"
          >
            <span className="material-symbols-outlined text-[400px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          </motion.div>
        </section>

        {/* Instagram Gallery */}
        <section className="py-32 bg-background relative overflow-hidden">
          <div className="px-margin-mobile md:px-margin-desktop mb-20 text-center relative z-10">
            <motion.h3 {...fadeInUp} className="font-label-caps text-label-caps text-primary mb-6 tracking-[0.5em] uppercase">@JAVAHAUS_HERITAGE</motion.h3>
            <motion.h2 {...fadeInUp} className="font-headline-lg text-5xl md:text-headline-lg uppercase tracking-tighter leading-none">FROM THE HEART OF HARARE</motion.h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-margin-mobile md:px-margin-desktop relative z-10">
            {[product1Img, product2Img, product3Img, heroImg].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`aspect-square bg-surface-variant overflow-hidden group relative border border-outline-variant/10 ${i % 2 === 1 ? 'md:mt-16' : ''}`}
              >
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" alt={`Archive ${i}`} src={img} />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </motion.div>
            ))}
          </div>
          {/* Background Motif */}
          <div className="absolute top-1/2 left-0 w-full h-1/2 mudcloth-pattern opacity-[0.03] -z-0"></div>
        </section>

        {/* CTA Section */}
        <section className="py-32 bg-tertiary-container text-on-tertiary-container px-margin-mobile md:px-margin-desktop torn-edge-top relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center relative z-10">
            <motion.div {...fadeInUp} className="space-y-10">
              <h2 className="font-headline-lg text-6xl md:text-display-lg mb-6 leading-[0.85] uppercase tracking-tighter">Need a bespoke <br /><span className="italic">consultation?</span></h2>
              <p className="font-body-lg text-xl md:text-body-lg mb-8 opacity-90 leading-relaxed max-w-md">
                Our WhatsApp Concierge offers direct access to our Harare studio for size inquiries, fabric details, and custom stitching requests.
              </p>
              <a 
                className="inline-flex items-center gap-6 bg-on-tertiary-container text-tertiary-container px-12 py-6 font-label-caps text-sm tracking-[0.2em] hover:bg-on-tertiary-container/90 transition-all drop-border uppercase group" 
                href="https://wa.me/263775071803?text=Hello%20Java%20Haus,%20I%20have%20a%20bespoke%20request."
              >
                <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">chat</span>
                WHATSAPP CONCIERGE
              </a>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, rotate: 10 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="hidden md:block relative h-[500px]"
            >
              <div className="absolute inset-0 stitched-border border-on-tertiary-container opacity-20 transform rotate-6 scale-110"></div>
              <div className="absolute inset-4 stitched-border border-on-tertiary-container opacity-20 transform -rotate-3 scale-105"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span 
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="material-symbols-outlined text-[300px]" 
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  forum
                </motion.span>
              </div>
            </motion.div>
          </div>
          {/* Background Texture */}
          <div className="absolute inset-0 mudcloth-pattern opacity-10 pointer-events-none"></div>
        </section>
      </main>
    </motion.div>
  );
};

export default Home;
