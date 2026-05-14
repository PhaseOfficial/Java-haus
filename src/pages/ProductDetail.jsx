import anesuImg from "../assets/button up of shirt with orange java.jpg";
import detailImg from "../assets/flowing java clothe image.jpg";
import compositionImg from "../assets/man in orange java shirt.jpg";

const ProductDetail = () => {
  return (
    <div className="bg-surface text-matte-black font-body selection:bg-primary selection:text-white">
      <main className="pt-24 md:pt-40 pb-32 max-w-screen-2xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          {/* Hero Image Section */}
          <section className="lg:col-span-7 space-y-8">
            <div className="stitch-border overflow-hidden drop-border">
              <img
                className="w-full aspect-[4/5] object-cover transition-all duration-700 hover:scale-105"
                alt="Orange Java Shirt"
                src={anesuImg}
              />
            </div>
            
            {/* Details Grid */}
            <div className="hidden md:grid grid-cols-2 gap-8 mt-12">
              <div className="bg-cream border border-matte-black p-8 flex flex-col justify-between aspect-square drop-border">
                <span className="material-symbols-outlined text-primary text-5xl">auto_awesome</span>
                <div>
                  <h3 className="font-headline font-black text-3xl leading-none mb-4 uppercase">FUTURE<br />CRAFT.</h3>
                  <p className="font-label text-[10px] font-bold leading-relaxed uppercase tracking-widest opacity-60">Hand-stitched in Harare. Artisanal precision.</p>
                </div>
              </div>
              <div className="stitch-border overflow-hidden aspect-square">
                <img
                  className="w-full h-full object-cover transition-all duration-700"
                  alt="Tactile detail"
                  src={detailImg}
                />
              </div>
            </div>
          </section>

          {/* Product Info Section */}
          <section className="lg:col-span-5 lg:sticky lg:top-40">
            <div className="flex justify-between items-start mb-8">
              <div className="bg-primary text-cream px-4 py-2 text-[10px] font-label font-bold tracking-[0.2em] uppercase">
                Artifact No. 042
              </div>
              <div className="font-editorial text-2xl text-primary font-bold">
                Limited Edition
              </div>
            </div>

            <div className="border-b border-matte-black pb-10 mb-10">
              <h2 className="font-headline text-[60px] md:text-[80px] lg:text-[90px] font-black leading-[0.8] tracking-tighter uppercase break-words mb-6">
                ORANGE<br />JAVA PRINT<br />SHIRT.
              </h2>
              <div className="flex justify-between items-center">
                <span className="text-4xl md:text-5xl font-black tracking-tighter">$145.00</span>
                <span className="font-label text-[10px] bg-cream px-4 py-1 border border-primary uppercase">Limited Artifact</span>
              </div>
            </div>

            <div className="mb-12 space-y-8">
              <p className="text-2xl lg:text-3xl font-bold leading-[1.1] tracking-tight">
                A collision of West African java print and futuristic streetwear silhouettes. Stitched with care for the modern nomad.
              </p>
              <p className="font-editorial text-2xl text-primary border-l-4 border-primary pl-6 py-2">- Java Haus Studio, Harare</p>
            </div>

            <div className="space-y-10">
              <div className="flex items-center gap-8">
                <span className="font-label font-bold text-[10px] uppercase tracking-[0.3em] opacity-60">Select Size:</span>
                <div className="flex gap-4">
                  {["S", "M", "L", "XL"].map(size => (
                    <button key={size} className="w-12 h-12 border border-matte-black font-label text-xs hover:bg-matte-black hover:text-cream transition-all uppercase">
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary CTA */}
              <button className="java-button w-full py-8 text-xl flex justify-between items-center group drop-border">
                <span className="font-headline font-black uppercase tracking-tighter group-hover:italic transition-all">ADD TO COLLECTION</span>
                <span className="material-symbols-outlined text-4xl group-hover:translate-x-2 transition-transform">shopping_cart</span>
              </button>
              
              {/* Additional Info */}
              <div className="pt-12 border-t border-matte-black border-dashed grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-label font-bold text-[10px] uppercase tracking-widest mb-4 opacity-50">Shipping</h4>
                  <p className="font-label text-[10px] font-bold uppercase">Worldwide delivery from Zimbabwe.</p>
                </div>
                <div>
                  <h4 className="font-label font-bold text-[10px] uppercase tracking-widest mb-4 opacity-50">Craft</h4>
                  <p className="font-label text-[10px] font-bold uppercase">14 hours of manual labor per piece.</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Composition Section */}
        <section className="mt-32 md:mt-48 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-12">
            <div className="border-t-2 border-primary pt-12">
              <h4 className="font-label font-bold text-[10px] uppercase tracking-[0.4em] mb-8 text-primary">The Composition</h4>
              <ul className="space-y-8">
                <li className="flex items-center gap-6">
                  <span className="w-4 h-4 bg-primary shrink-0"></span>
                  <p className="text-4xl md:text-5xl font-black leading-none uppercase tracking-tighter">100% Java Print Cotton</p>
                </li>
                <li className="flex items-center gap-6">
                  <span className="w-4 h-4 bg-gold shrink-0"></span>
                  <p className="text-4xl md:text-5xl font-black leading-none uppercase tracking-tighter">Artisanal Stamping</p>
                </li>
                <li className="flex items-center gap-6">
                  <span className="w-4 h-4 bg-matte-black shrink-0"></span>
                  <p className="text-4xl md:text-5xl font-black leading-none uppercase tracking-tighter">Futuristic Silhouette</p>
                </li>
              </ul>
            </div>
            
            <p className="font-editorial text-2xl lg:text-3xl leading-snug text-primary p-8 border border-primary border-dashed bg-cream italic">
              &quot;Designed for movement, archived for heritage. Wear it until it becomes a part of you.&quot;
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="stitch-border p-2 bg-matte-black drop-border">
              <img
                className="w-full transition-all duration-1000"
                alt="Man in Java"
                src={compositionImg}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProductDetail;
