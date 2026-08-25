type Props = {};

const HomePage = ({}: Props) => {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-16">
    
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-slate-800 p-8 md:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
              Welcome to EaseUI Library
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Build Faster with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500">EaseUI</span>
            </h1>

            <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
              A modern, lightweight, and fully customizable React component library crafted with Tailwind CSS and smooth animations.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <span className="text-xs  text-white font-mono">EaseUI Demo Preview</span>
              </div>
              <div className="space-y-3 pt-1">
                <div className="h-24 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-inner">
                  Interactive Carousel Card
                </div>
                <div className="flex gap-2">
                  <div className="h-8 flex-1 rounded-lg bg-slate-800 border border-slate-700/50"></div>
                  <div className="h-8 w-20 rounded-lg bg-indigo-600/80"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-3 shadow-lg hover:border-indigo-500/30 transition-colors duration-300">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold text-lg border border-indigo-500/20">
            ⚡
          </div>
          <h3 className="text-xl font-bold text-white">Lightning Fast</h3>
          <p className="text-sm  text-white leading-relaxed">
            Optimized for performance with clean code structures and zero unnecessary heavy dependencies.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-3 shadow-lg hover:border-purple-500/30 transition-colors duration-300">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold text-lg border border-purple-500/20">
            🎨
          </div>
          <h3 className="text-xl font-bold text-white">Fully Customizable</h3>
          <p className="text-sm  text-white leading-relaxed">
            Easily tailor styles, variants, and props to match your unique brand identity and design system.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-3 shadow-lg hover:border-pink-500/30 transition-colors duration-300">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400 font-bold text-lg border border-pink-500/20">
            ✨
          </div>
          <h3 className="text-xl font-bold text-white">Smooth Animations</h3>
          <p className="text-sm  text-white leading-relaxed">
            Fluid micro-interactions and transition effects designed for exceptional user experience.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;