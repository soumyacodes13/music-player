function SongCard({ song, onSave, onDelete }) {
  return (
    <li>
      <strong>{song.title}</strong> - {song.artist}
      <br />
      <audio src={song.previewUrl} controls />

      {onSave && (
        <>
          <br />
          <button onClick={() => onSave(song)}>
            Add to Playlist
          </button>
        </>
      )}

      {onDelete && (
        <>
          <br />
          <button onClick={() => onDelete(song._id)}>
            Delete
          </button>
        </>
      )}
    </li>
  );
}

export default SongCard;
