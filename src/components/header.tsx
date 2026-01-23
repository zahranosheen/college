import Navigation from "@/components/navigation";

export default function Header() {
  return (
    <header
      className="relative h-[450px] bg-cover bg-center"
      style={{ backgroundImage: "url('/college.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 h-full flex flex-col">
        
        {/* Top Navbar */}
        <div className="flex justify-between items-center px-8 py-5">
          <div className="flex items-center gap-3 text-white">
            <img src="/images.jfif" className="w-12 h-12" />
            <h1 className="text-2xl font-bold">
              SAME College
            </h1>
          </div>
          <Navigation />
        </div>

        {/* Hero Content */}
        <div className="flex-grow flex flex-col justify-center items-center text-center text-white px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to SAME College
          </h2>
          <p className="text-lg md:text-xl mb-6 max-w-2xl">
            Empowering students with quality education, innovation, and leadership.
          </p>

          <div className="flex gap-4">
            <button className="bg-yellow-400 text-black px-6 py-3 rounded font-semibold hover:bg-yellow-300">
              Admissions
            </button>
            <button className="border border-white px-6 py-3 rounded hover:bg-white hover:text-black">
              Learn More
            </button>
          </div>
        </div>

      </div>
    </header>
  );
}