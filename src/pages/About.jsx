import { Link } from "react-router-dom";
import aboutHeroImg from "../assets/gentleman in java shirt 2.jpg";
import weavingImg from "../assets/flowing java clothe image.jpg";
import workshopImg from "../assets/java present.jpg";
import teamImg from "../assets/two gentleman in java print shirts.jpg";

const About = () => {
  return (
    <div className="bg-surface text-matte-black font-body selection:bg-primary selection:text-white">
      <main className="pt-24 pb-32">
        {/* Story Section */}
        <section className="px-6 mb-24 md:mb-40">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-12 flex flex-wrap gap-6 items-center">
              <span className="font-label font-bold text-[10px] tracking-widest uppercase bg-primary text-cream px-4 py-2">EST. 2024</span>
              <span className="font-label font-bold text-[10px] tracking-widest uppercase border-b border-matte-black">Studio: Harare, Zimbabwe</span>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
              <div className="lg:col-span-7">
                <h1 className="font-headline font-black text-6xl md:text-8xl lg:text-9xl uppercase mb-12 leading-[0.8] tracking-tighter">
                  A STORY <br />
                  <span className="text-primary italic font-normal lowercase">of</span> <br />
                  HERITAGE
                </h1>
                <div className="flex flex-col justify-center space-y-12">
                  <blockquote className="text-3xl md:text-4xl lg:text-5xl font-editorial leading-tight border-l-4 border-primary pl-8 lg:pl-12 py-4 italic">
                    &quot;We are stitching the whispers of our ancestors into the fabric of the future.&quot;
                  </blockquote>
                  <div className="space-y-8 max-w-2xl">
                    <p className="text-lg md:text-xl font-medium leading-relaxed opacity-80">
                      Java Haus is more than a fashion brand; it is a movement. We celebrate the intersection of traditional West African prints and the bold energy of modern Afrofuturism.
                    </p>
                    <p className="font-label font-black uppercase tracking-tighter text-sm border-b-2 border-primary inline-block pb-2">
                      ARTISANAL PRECISION. FUTURE SILHOUETTES.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-5 relative mt-12 lg:mt-0">
                <div className="stitch-border bg-cream overflow-hidden rotate-2 drop-border">
                  <img
                    alt="Java Haus Gentleman"
                    className="w-full h-auto grayscale transition-all duration-1000 hover:grayscale-0"
                    src={aboutHeroImg}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars / Values Section */}
        <section className="bg-matte-black text-cream py-32 mb-24 md:mb-40 torn-edge-top torn-edge-bottom overflow-hidden">
          <div className="max-w-screen-2xl mx-auto px-6">
            <h2 className="font-headline font-black text-5xl md:text-8xl lg:text-9xl uppercase mb-32 -rotate-1 leading-[0.8] tracking-tighter">
              OUR PILLARS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
              <div className="space-y-6 p-8 border border-primary/20 hover:border-primary transition-all duration-500">
                <div className="text-primary font-black text-6xl lg:text-8xl mb-4 italic">01</div>
                <h3 className="font-headline font-black text-2xl lg:text-3xl uppercase tracking-tighter text-primary">Heritage</h3>
                <p className="text-lg font-medium leading-relaxed opacity-70">Deeply rooted in the storytelling traditions of African textiles and geometric motifs.</p>
              </div>
              <div className="space-y-6 p-8 border border-primary/20 hover:border-primary transition-all duration-500 md:mt-24">
                <div className="text-primary font-black text-6xl lg:text-8xl mb-4 italic">02</div>
                <h3 className="font-headline font-black text-2xl lg:text-3xl uppercase tracking-tighter text-primary">Future</h3>
                <p className="text-lg font-medium leading-relaxed opacity-70">Evolving our craft through futuristic shapes and a vision of global African influence.</p>
              </div>
              <div className="space-y-6 p-8 border border-primary/20 hover:border-primary transition-all duration-500">
                <div className="text-primary font-black text-6xl lg:text-8xl mb-4 italic">03</div>
                <h3 className="font-headline font-black text-2xl lg:text-3xl uppercase tracking-tighter text-primary">Craft</h3>
                <p className="text-lg font-medium leading-relaxed opacity-70">Every garment is a document of labor, hand-stitched with precision in our Harare studio.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 px-6 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
            <div className="lg:col-span-5 space-y-12">
              <div>
                <span className="font-label font-bold uppercase tracking-[0.4em] text-[10px] text-primary mb-4 block">Get in Touch</span>
                <h2 className="font-headline font-black text-6xl md:text-8xl uppercase leading-[0.8] tracking-tighter">CONTACT<br />THE HAUS</h2>
              </div>
              
              <div className="space-y-8">
                <div className="p-8 bg-cream border border-matte-black shadow-sm">
                  <h4 className="font-label font-black text-xs uppercase tracking-widest mb-4">Direct Inquiry</h4>
                  <p className="font-body text-xl italic mb-6">For bespoke tailoring, sizing questions, or just a conversation about craft.</p>
                  <a href="mailto:haus@javahaus.co.zw" className="font-headline font-bold text-2xl text-primary border-b border-primary hover:tracking-widest transition-all">
                    haus@javahaus.co.zw
                  </a>
                </div>
                
                <div className="flex gap-12 font-label font-bold text-[10px] uppercase tracking-widest opacity-60">
                  <a href="https://instagram.com/natai.natai" className="hover:text-primary hover:opacity-100 transition-all">Instagram</a>
                  <a href="#" className="hover:text-primary hover:opacity-100 transition-all">WhatsApp</a>
                  <a href="#" className="hover:text-primary hover:opacity-100 transition-all">YouTube</a>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7 bg-cream p-12 border border-matte-black">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Your Name</label>
                    <input type="text" className="w-full bg-transparent border-b border-matte-black py-4 px-2 focus:border-primary focus:ring-0 font-body text-lg" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Your Email</label>
                    <input type="email" className="w-full bg-transparent border-b border-matte-black py-4 px-2 focus:border-primary focus:ring-0 font-body text-lg" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Subject</label>
                  <select className="w-full bg-transparent border-b border-matte-black py-4 px-2 focus:border-primary focus:ring-0 font-body text-lg appearance-none">
                    <option>Bespoke Tailoring Request</option>
                    <option>Wholesale Inquiry</option>
                    <option>Press & Collaboration</option>
                    <option>General Question</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Your Message</label>
                  <textarea rows="4" className="w-full bg-transparent border-b border-matte-black py-4 px-2 focus:border-primary focus:ring-0 font-body text-lg resize-none" placeholder="How can the Haus help you?"></textarea>
                </div>
                <button type="submit" className="java-button w-full text-sm">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Visual Archive */}
        <section className="px-6 mt-40">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="aspect-square stitch-border overflow-hidden">
                <img src={weavingImg} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Process 1" />
              </div>
              <div className="aspect-square stitch-border overflow-hidden md:mt-12">
                <img src={workshopImg} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Process 2" />
              </div>
              <div className="aspect-square stitch-border overflow-hidden">
                <img src={teamImg} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Process 3" />
              </div>
              <div className="aspect-square stitch-border overflow-hidden md:mt-12">
                <img src={aboutHeroImg} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Process 4" />
              </div>
           </div>
        </section>
      </main>
    </div>
  );
};

export default About;
