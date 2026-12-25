// 7. Copy a Playlist
// The job: Make a copy of a playlist and add one song to the copy.
// Hint: The object is new. Is the list inside it new too?

export function withSong(playlist, song) {
  const copy = { ...playlist };
  copy.songs.push(song);
  return copy;
}
