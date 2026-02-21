import { useState, useEffect } from "react";
import SearchSection from "../components/SearchSection";
import MoodSection from "../components/MoodSection";
import PlaylistSection from "../components/PlaylistSection";
import api from "../services/api";

function Dashboard() {
  const [playlist, setPlaylist] = useState([]);
  const [playlistLoading, setPlaylistLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("search");

  const fetchPlaylist = async () => {
    try {
      setPlaylistLoading(true);
      const res = await api.get("/songs");
      setPlaylist(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setPlaylistLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaylist();
  }, []);

  const saveSong = async (song) => {
    try {
      await api.post("/songs", {
        title: song.title,
        artist: song.artist,
        albumArt: song.albumArt,
        previewUrl: song.previewUrl,
        moodTag: ""
      });

      fetchPlaylist();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving song");
    }
  };

  const deleteSong = async (id) => {
    try {
      await api.delete(`/songs/${id}`);
      fetchPlaylist();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-warmCream pt-28 px-6 md:px-16">

      {/* Page Heading */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Your Music Space 🎵
        </h1>
        <p className="text-gray-500 mt-2">
          Discover songs by mood and build your personal vibe.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT PANEL */}
        <div className="lg:col-span-2 space-y-8">

          {/* Tabs */}
          <div className="flex gap-4">
            {["search", "mood"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  px-5 py-2 rounded-full text-sm font-medium transition
                  ${
                    activeTab === tab
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-white text-gray-600 shadow-sm hover:shadow-md"
                  }
                `}
              >
                {tab === "search" ? "Search Songs" : "Mood Vibes"}
              </button>
            ))}
          </div>

          {/* Active Section */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">
            {activeTab === "search" && (
              <SearchSection onSave={saveSong} />
            )}

            {activeTab === "mood" && (
              <MoodSection onSave={saveSong} />
            )}
          </div>

        </div>

        {/* RIGHT SIDEBAR */}
        <div className="bg-white p-8 rounded-3xl shadow-lg h-fit sticky top-32">

          <h2 className="text-xl font-semibold mb-6 text-gray-800">
            Your Playlist
          </h2>

          <PlaylistSection
            playlist={playlist}
            onDelete={deleteSong}
            loading={playlistLoading}
          />

        </div>

      </div>
    </div>
  );
}

export default Dashboard;