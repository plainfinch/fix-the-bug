// Spread copies one level. Both playlists still pointed at the same songs list,
// so adding to one added to both. Build a new list as well.
export function withSong(playlist, song) {
  return { ...playlist, songs: [...playlist.songs, song] };
}
