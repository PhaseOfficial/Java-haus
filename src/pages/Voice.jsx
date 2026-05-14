import { Link } from "react-router-dom";

const Voice = () => {
  return (
    <div className="bg-surface text-matte-black font-body selection:bg-primary selection:text-white">
      <main className="pt-28 md:pt-40 pb-32 px-6 max-w-screen-2xl mx-auto">
        {/* Header Section */}
        <section className="mb-20 space-y-8 border-b border-matte-black pb-12">
          <div className="flex items-center gap-4">
            <span className="font-label font-bold text-[10px] tracking-[0.4em] text-primary uppercase">The Oral History</span>
          </div>
          <h2 className="font-headline font-black text-6xl md:text-9xl uppercase tracking-tighter italic">
            HAUS <br /> VOICES
          </h2>
          <p className="font-editorial text-2xl md:text-4xl text-matte-black/70 max-w-3xl leading-tight">
            How does the fabric speak to you? A study of texture, memory, and the resonance of heritage streetwear.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Contribution Form */}
          <div className="lg:col-span-5 bg-matte-black text-cream p-10 md:p-16 stitch-border drop-border">
            <h3 className="font-headline font-black text-3xl md:text-4xl uppercase tracking-tighter mb-8 italic text-primary">
              SHARE YOUR <br /> STITCH
            </h3>
            <p className="font-body text-lg opacity-70 mb-12 leading-relaxed">
              Every garment carries a narrative. Contribute yours to the digital archive. How does Java Haus fit into your future?
            </p>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Identity</label>
                <input className="w-full bg-surface text-matte-black border-none px-6 py-4 font-label font-bold focus:ring-2 focus:ring-primary uppercase tracking-widest text-[10px]" placeholder="YOUR NAME (OR ANONYMOUS)" />
              </div>
              <div className="space-y-2">
                <label className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Your Narrative</label>
                <textarea className="w-full bg-surface text-matte-black border-none px-6 py-4 font-body focus:ring-2 focus:ring-primary h-40 resize-none" placeholder="DESCRIBE THE TEXTURE..."></textarea>
              </div>
              <button className="java-button w-full !bg-primary !border-primary py-6 text-sm">
                COMMIT TO ARCHIVE
              </button>
            </form>
          </div>

          {/* Voices List */}
          <div className="lg:col-span-7 space-y-16">
            <article className="border-l-4 border-primary pl-8 space-y-6 bg-cream/30 p-8 stitch-border-dashed">
              <p className="font-editorial text-2xl md:text-3xl leading-snug italic opacity-90">
                &quot;The orange java shirt feels like a second skin, but with the weight of a thousand stories. It&apos;s architectural yet deeply organic.&quot;
              </p>
              <div className="flex justify-between items-center">
                <h4 className="font-label font-black text-xs uppercase tracking-widest text-primary">— T. MAKONI</h4>
                <p className="font-label text-[9px] opacity-40 uppercase tracking-tighter">Verified Owner | 14.05.26</p>
              </div>
            </article>

            <article className="border-l-4 border-primary pl-8 space-y-6 p-8">
              <p className="font-editorial text-2xl md:text-3xl leading-snug italic opacity-90">
                &quot;The precision of the stitching is what caught me. It feels like high fashion, but it smells like the Harare studio. Raw luxury at its best.&quot;
              </p>
              <div className="flex justify-between items-center">
                <h4 className="font-label font-black text-xs uppercase tracking-widest text-primary">— S. GUMEDE</h4>
                <p className="font-label text-[9px] opacity-40 uppercase tracking-tighter">Verified Owner | 02.05.26</p>
              </div>
            </article>

            <div className="pt-12">
              <Link to="/collection" className="font-editorial text-2xl text-primary border-b border-primary hover:tracking-widest transition-all">
                EXPLORE THE PIECES THEY SPEAK OF <span className="material-symbols-outlined align-middle ml-2">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Voice;
