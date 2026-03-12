import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    // "overflow-y-auto" ensure karta hai ki scroll kaam kare
    <div className="min-h-screen bg-black text-white overflow-y-auto selection:bg-emerald-500/30">
      {/* --- Navigation (Header Chota Kar Diya) --- */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          {" "}
          {/* py-4 se py-3 kiya */}
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <span>🦁</span>{" "}
            <span className="hidden sm:inline">Wildlife AR</span>
          </h1>
          <button
            onClick={() => navigate("/home")}
            className="px-5 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-sm font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/40"
          >
            Explore →
          </button>
        </div>
      </nav>

      {/* --- Hero Section (Padding kam ki hai) --- */}
      <section className="relative bg-zinc-900 overflow-hidden px-6 py-16 sm:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-black to-teal-950/20" />

        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 leading-tight">
            Discover Wildlife in <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Augmented Reality
            </span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            Explore 9 amazing animals with interactive 3D models and realistic
            animations. Place them in your world with AR technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/home")}
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-lg transition-all"
            >
              Start Exploring
            </button>
            <button
              onClick={() => navigate("/home")}
              className="px-8 py-3 border border-zinc-700 hover:border-emerald-500 text-white font-bold rounded-lg transition-all"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* --- Features Section --- */}
      <section className="relative px-6 py-10 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-2">Powerful Features</h3>
            <p className="text-zinc-500">
              Immersive wildlife education at your fingertips
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: "🎭",
                title: "3D Models",
                desc: "Detailed animals with realistic textures.",
              },
              {
                icon: "✨",
                title: "Animations",
                desc: "Idle, walking, running, and jumping states.",
              },
              {
                icon: "🌍",
                title: "AR Mode",
                desc: "Place animals in your real-world environment.",
              },
              // ... Add more if needed, but keeping it tight helps scrolling
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/80 transition-all"
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h4 className="text-lg font-bold mb-1">{feature.title}</h4>
                <p className="text-zinc-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Animals Grid (Compact) --- */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold mb-8 text-center">
            Meet the Animals
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              "🦁 Lion",
              "🐺 Wolf",
              "🦌 Deer",
              "🐄 Cow",
              "🐴 Horse",
              "🐸 Frog",
              "🐍 Snake",
              "🐭 Rat",
              "🕷️ Spider",
            ].map((animal) => (
              <div
                key={animal}
                className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/30 text-center hover:border-emerald-500 transition-all cursor-pointer"
              >
                <span className="text-xl block">{animal.split(" ")[0]}</span>
                <span className="text-xs text-zinc-400">
                  {animal.split(" ")[1]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer (Simplified) */}
      <footer className="border-t border-zinc-800 py-10 text-center">
        <p className="text-zinc-600 text-xs">
          © 2026 Wildlife AR • Built with React
        </p>
      </footer>
    </div>
  );
}

export default LandingPage;
