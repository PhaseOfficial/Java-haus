import { motion } from "framer-motion";
import contactHeroImg from "../assets/flowing java clothe image.jpg";
import mapImg from "../assets/company logo on red textured backround.jpg"; 

const Contact = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const contactMethods = [
    { icon: "chat", label: "WHATSAPP CONCIERGE", value: "+263 77 507 1803", link: "https://wa.me/263775071803" },
    { icon: "camera_alt", label: "INSTAGRAM", value: "@javahaus.heritage", link: "https://instagram.com/natai.natai" },
    { icon: "mail", label: "DIRECT CORRESPONDENCE", value: "haus@javahaus.co.zw", link: "mailto:haus@javahaus.co.zw" },
    { icon: "public", label: "FACEBOOK", value: "Java Haus Heritage", link: "#" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background text-on-surface font-body-md overflow-x-hidden relative"
    >
      <main className="relative pt-32 pb-32 z-10">
        {/* Hero Title Section */}
        <section className="px-margin-mobile md:px-margin-desktop py-20 grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            <span className="font-label-caps text-[10px] text-tertiary mb-4 block uppercase tracking-[0.6em] border-l-4 border-primary pl-4">GET IN TOUCH</span>
            <h1 className="font-display-lg text-[12vw] md:text-display-lg text-primary max-w-xl leading-none uppercase tracking-tighter">
              The Concierge <br /> <span className="italic font-normal">Atelier.</span>
            </h1>
          </motion.div>
          <motion.div 
            initial={{ rotate: 10, opacity: 0, scale: 0.9 }}
            animate={{ rotate: 1, opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative overflow-hidden h-[350px] border-4 border-primary drop-border shadow-2xl group"
          >
            <img 
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" 
              alt="Artisan Table" 
              src={contactHeroImg} 
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
          </motion.div>
        </section>

        {/* Contact Channels & Form Patchwork */}
        <section className="px-margin-mobile md:px-margin-desktop py-12 grid grid-cols-1 lg:grid-cols-12 gap-patchwork-gap">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-16">
            <motion.div 
              {...fadeInUp}
              className="bg-surface p-12 relative overflow-hidden shadow-xl border border-outline-variant/10"
            >
              <div className="absolute top-0 left-0 w-full h-2 mudcloth-pattern opacity-30"></div>
              <h3 className="font-headline-lg text-3xl mb-12 text-on-surface uppercase tracking-tighter">Digital Threads</h3>
              
              <div className="space-y-10">
                {contactMethods.map((method, i) => (
                  <motion.a 
                    key={i}
                    href={method.link}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-8 group"
                  >
                    <div className="w-14 h-14 bg-on-surface flex items-center justify-center text-surface group-hover:bg-primary transition-all duration-300 transform group-hover:rotate-12">
                      <span className="material-symbols-outlined text-2xl">{method.icon}</span>
                    </div>
                    <div>
                      <p className="font-label-caps text-[9px] text-outline uppercase tracking-[0.3em] mb-1">{method.label}</p>
                      <p className="font-subheading text-xl md:text-2xl group-hover:text-primary transition-colors">{method.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
              
              {/* Hours */}
              <div className="mt-20 pt-10 border-t border-dashed border-outline-variant/30 relative">
                <div className="flex items-center gap-4 mb-6">
                  <span className="material-symbols-outlined text-primary">schedule</span>
                  <span className="font-label-caps text-[10px] uppercase tracking-[0.4em] font-bold">WORKING HOURS</span>
                </div>
                <div className="space-y-2 opacity-80">
                  <p className="font-body-lg text-lg">Monday — Friday: 09:00 - 17:00 CAT</p>
                  <p className="font-body-lg text-lg">Saturday: By Appointment Only</p>
                </div>
                
                {/* Handwriting Doodle */}
                <div className="absolute -bottom-6 right-6 rotate-6 opacity-20 select-none pointer-events-none">
                  <span className="font-headline-lg text-primary text-6xl italic lowercase">crafted by artists</span>
                </div>
              </div>
            </motion.div>

            {/* Stylized Map */}
            <motion.div 
              {...fadeInUp}
              className="relative w-full aspect-square bg-surface border-4 border-on-surface overflow-hidden shadow-2xl group"
            >
              <img 
                className="w-full h-full object-cover opacity-40 mix-blend-multiply grayscale brightness-125" 
                alt="Map of Harare Hub" 
                src={mapImg} 
              />
              {/* Animated Map Overlays */}
              <div className="absolute inset-0 mudcloth-pattern opacity-10"></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="bg-primary text-on-primary p-6 organic-shape shadow-2xl flex flex-col items-center border-2 border-white/20"
                >
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                  <span className="font-label-caps text-[10px] mt-2 uppercase tracking-[0.4em] font-black text-center leading-none">THE <br /> HARARE <br /> HUB</span>
                </motion.div>
              </div>
              
              <div className="absolute bottom-6 left-6 font-label-caps text-[10px] tracking-widest opacity-40 uppercase font-black">
                Coordinates: 17.8252° S, 31.0335° E
              </div>
            </motion.div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div 
              {...fadeInUp}
              className="p-10 md:p-20 border-2 border-dashed border-outline-variant/30 bg-surface/50 backdrop-blur-xl shadow-2xl relative"
            >
              <div className="absolute -top-10 -right-10 text-primary opacity-[0.05] pointer-events-none">
                 <span className="material-symbols-outlined text-[300px]">edit</span>
              </div>
              
              <h2 className="font-display-lg text-5xl md:text-6xl mb-12 text-on-surface uppercase tracking-tighter leading-none">Speak with <br /> our <span className="text-primary italic font-normal">Tailors.</span></h2>
              
              <form className="space-y-12 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="group relative">
                    <label className="font-label-caps text-[10px] text-outline block mb-4 uppercase tracking-[0.5em] font-bold">FULL NAME</label>
                    <input 
                      className="w-full bg-transparent border-b-2 border-on-surface/20 focus:border-primary focus:ring-0 px-0 py-4 font-body-lg text-xl placeholder:opacity-20 transition-all outline-none" 
                      placeholder="CHIEDZA DHLAMINI" 
                      type="text" 
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-500 group-focus-within:w-full"></div>
                  </div>
                  <div className="group relative">
                    <label className="font-label-caps text-[10px] text-outline block mb-4 uppercase tracking-[0.5em] font-bold">EMAIL ADDRESS</label>
                    <input 
                      className="w-full bg-transparent border-b-2 border-on-surface/20 focus:border-primary focus:ring-0 px-0 py-4 font-body-lg text-xl placeholder:opacity-20 transition-all outline-none" 
                      placeholder="C.DHLA@CULTURE.CO" 
                      type="email" 
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-500 group-focus-within:w-full"></div>
                  </div>
                </div>
                
                <div className="group relative">
                  <label className="font-label-caps text-[10px] text-outline block mb-4 uppercase tracking-[0.5em] font-bold">SUBJECT OF INTEREST</label>
                  <select className="w-full bg-transparent border-b-2 border-on-surface/20 focus:border-primary focus:ring-0 px-0 py-4 font-body-lg text-xl transition-all outline-none appearance-none">
                    <option>Custom Atelier Request</option>
                    <option>Wholesale Partnerships</option>
                    <option>Sustainability Journal Inquiry</option>
                    <option>General Correspondence</option>
                  </select>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-500 group-focus-within:w-full"></div>
                </div>

                <div className="relative group">
                  <label className="font-label-caps text-[10px] text-outline block mb-4 uppercase tracking-[0.5em] font-bold">YOUR MESSAGE</label>
                  <textarea 
                    className="w-full bg-transparent border-2 border-dashed border-outline-variant/30 focus:border-primary focus:ring-0 p-8 font-body-lg text-xl placeholder:opacity-20 transition-all outline-none resize-none" 
                    placeholder="TELL US YOUR STORY..." 
                    rows="6"
                  ></textarea>
                </div>

                <div className="flex justify-end pt-8">
                  <button className="bg-on-surface text-surface py-8 px-16 font-label-caps text-sm tracking-[0.3em] organic-shape relative group hover:bg-primary transition-all duration-500 uppercase shadow-2xl overflow-hidden" type="submit">
                    <span className="relative z-10">SEND TRANSMISSION</span>
                    <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <div className="absolute bottom-0 right-0 border-r-8 border-b-8 border-tertiary"></div>
                  </button>
                </div>
              </form>
            </motion.div>
            
            {/* Artistic Texture Block */}
            <div className="mt-16 grid grid-cols-3 gap-6 h-40">
              <motion.div 
                whileHover={{ rotate: -5, scale: 1.05 }}
                className="bg-secondary-container flex items-center justify-center shadow-lg transform rotate-2 border border-black/5"
              >
                <span className="material-symbols-outlined text-4xl text-on-secondary-container opacity-40">content_cut</span>
              </motion.div>
              <motion.div 
                whileHover={{ rotate: 5, scale: 1.05 }}
                className="bg-primary-container flex items-center justify-center shadow-lg transform -rotate-3 border border-black/5"
              >
                <span className="material-symbols-outlined text-4xl text-white opacity-40">auto_awesome</span>
              </motion.div>
              <motion.div 
                whileHover={{ rotate: -2, scale: 1.05 }}
                className="bg-tertiary-container flex items-center justify-center shadow-lg transform rotate-1 border border-black/5"
              >
                <span className="material-symbols-outlined text-4xl text-on-tertiary-container opacity-40">eco</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Floating Background Motif */}
        <div className="absolute top-[15%] right-0 pointer-events-none opacity-[0.03]">
           <span className="material-symbols-outlined text-[600px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
        </div>
      </main>
    </motion.div>
  );
};

export default Contact;
