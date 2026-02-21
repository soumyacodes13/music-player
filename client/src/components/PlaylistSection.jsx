import SongCard from "./SongCard";

function PlaylistSection({ playlist, onDelete, loading }) {
  return (
    <div>
      <h3>Your Playlist</h3>

      {loading && <p>Loading your playlist...</p>}

      {!loading && playlist.length === 0 && (
        <p>No songs yet. Add some vibes.</p>
      )}

      <ul>
        {playlist.map((song) => (
          <SongCard
            key={song._id}
            song={song}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default PlaylistSection;
