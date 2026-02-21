import { useState } from "react";
import SongCard from "./SongCard";
import api from "../services/api";

function SearchSection({ onSave }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);



  const handleSearch = async () => {
    if (!searchTerm.trim()) return;

    try {
      setLoading(true);
      setHasSearched(true);

      const res = await api.get(`/songs/search?q=${searchTerm}`);
      setSongs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };



  return (
    <div>
      <h3>Search Songs</h3>

      <input
        placeholder="Search songs"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      {loading && <p>Searching songs...</p>}

      {!loading && hasSearched && songs.length === 0 && (
        <p>No songs found.</p>
      )}


      <ul>
        {songs.map((song, index) => (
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

export default SearchSection;
