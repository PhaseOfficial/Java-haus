const Profile = () => {
  return (
    <div className="bg-surface text-matte-black font-body selection:bg-primary selection:text-white">
      <main className="pt-28 md:pt-40 pb-32 px-6 max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center md:items-start border-b border-matte-black pb-12">
          <div className="w-40 h-40 md:w-56 md:h-56 stitch-border bg-cream overflow-hidden drop-border">
            <div className="w-full h-full flex items-center justify-center bg-primary/5">
              <span className="material-symbols-outlined text-8xl text-primary/20">person</span>
            </div>
          </div>
          
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="space-y-2">
              <span className="font-label font-bold text-[10px] tracking-[0.3em] bg-primary text-cream px-3 py-1 inline-block uppercase">Haus Member</span>
              <h1 className="font-headline font-black text-5xl md:text-7xl uppercase tracking-tighter">P. NDLOVU</h1>
            </div>
            <p className="font-editorial text-2xl opacity-60 italic">Member since May 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16">
          {/* Stats/Info */}
          <div className="lg:col-span-4 space-y-8">
            <div className="p-8 border border-primary bg-cream drop-border">
              <h3 className="font-label font-black text-xs uppercase tracking-widest mb-6 border-b border-primary/10 pb-4">COLLECTION STATS</h3>
              <ul className="space-y-4 font-body text-lg">
                <li className="flex justify-between">
                  <span className="opacity-60">Artifacts Owned</span>
                  <span className="font-black text-primary">04</span>
                </li>
                <li className="flex justify-between">
                  <span className="opacity-60">Bespoke Orders</span>
                  <span className="font-black text-primary">01</span>
                </li>
                <li className="flex justify-between">
                  <span className="opacity-60">Haus Credits</span>
                  <span className="font-black text-primary">120 pts</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <button className="java-button w-full text-xs">
                EDIT PROFILE
              </button>
              <button className="w-full bg-transparent border border-matte-black py-3 text-[10px] font-label font-bold uppercase tracking-widest hover:bg-matte-black hover:text-cream transition-all">
                LOGOUT
              </button>
            </div>
          </div>

          {/* Activity */}
          <div className="lg:col-span-8 space-y-12">
            <h2 className="font-headline font-black text-4xl uppercase tracking-tighter italic border-l-4 border-primary pl-6">RECENT ARTIFACTS</h2>
            
            <div className="space-y-6">
              {[1, 2].map((item) => (
                <div key={item} className="group border border-matte-black p-6 bg-cream hover:bg-surface transition-colors cursor-pointer flex gap-8 items-center">
                  <div className="w-24 h-24 bg-primary/10 stitch-border flex-shrink-0"></div>
                  <div className="flex-1">
                    <span className="font-label text-[10px] text-primary uppercase tracking-widest">Delivered 12.04.26</span>
                    <h3 className="font-headline font-bold text-2xl uppercase tracking-tighter">ORANGE JAVA SHIRT</h3>
                  </div>
                  <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </div>
              ))}

              <div className="flex items-center justify-center border border-primary border-dashed p-12 bg-cream/50 hover:bg-cream transition-all group cursor-pointer">
                <div className="text-center space-y-4">
                  <span className="material-symbols-outlined text-4xl text-primary group-hover:scale-110 transition-transform">add_circle</span>
                  <p className="font-label text-[10px] font-black uppercase tracking-[0.3em]">Acquire New Artifact</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
