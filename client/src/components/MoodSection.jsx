import { useState } from "react";
import api from "../services/api";
import SongCard from "./SongCard";

function MoodSection({ onSave }) {
  const [moodSongs, setMoodSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSelectedMood, setHasSelectedMood] = useState(false);

  const moods = ["happy", "calm", "chaotic", "sad", "focus"];

  const handleMoodClick = async (selectedMood) => {
    try {
      setLoading(true);
      setHasSelectedMood(true);

      const res = await api.get(`/songs/mood?mood=${selectedMood}`);
      setMoodSongs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-softLavender p-6 rounded-2xl shadow-md">
      <h3 className="text-xl font-semibold mb-4">
        How are you feeling?
      </h3>

      {/* Mood Buttons */}
      <div className="flex gap-3 flex-wrap mb-6">
        {moods.map((mood) => (
          <button
            key={mood}
            onClick={() => handleMoodClick(mood)}
            disabled={loading}
            className="
              px-4 py-2 
              bg-white 
              rounded-xl 
              shadow-sm 
              hover:shadow-md 
              transition 
              disabled:opacity-50
            "
          >
            {mood}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <p className="text-sm text-gray-600">
          Fetching mood vibes...
        </p>
      )}

      {/* Empty State */}
      {!loading && hasSelectedMood && moodSongs.length === 0 && (
        <p className="text-sm text-gray-600">
          No mood songs found.
        </p>
      )}

      {/* Songs List */}
      <ul className="space-y-4 mt-4">
        {moodSongs.map((song, index) => (
          <SongCard
            key={index}
            song={song}
            onSave={onSave}
          />
        ))}
      </ul>
    </div>
  );
}

export default MoodSection;