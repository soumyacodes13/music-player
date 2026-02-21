import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/bg.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-fixed bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <div className="relative z-10">
        <Navbar />

        {/* Hero */}
        <div className="flex flex-col items-center justify-center text-center px-6 pt-40 pb-20 text-white">

          <h1 className="text-5xl md:text-6xl font-medium max-w-3xl leading-tight">
            A cozy space for your
            <span className="ml-2 bg-gradient-to-r from-amber-300 to-rose-200 bg-clip-text text-transparent">
              music & memories
            </span>
          </h1>

          <p className="text-gray-300 max-w-lg mt-6">
            Discover songs by mood. Build playlists. Share vibes.
          </p>

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => navigate("/music")}
              className="bg-mutedPurple hover:bg-purple-700 px-8 py-3 rounded-full transition"
            >
              Explore Music
            </button>

            <button
              onClick={() => navigate("/games")}
              className="border border-white/40 px-8 py-3 rounded-full hover:bg-white/10 transition"
            >
              Mini Games
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;