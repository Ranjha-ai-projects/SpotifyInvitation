
export interface PlaylistItem {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  lyrics: string;
  date: string;
  location: string;
  mapsUrl: string;
}

export enum AppState {
  LANDING = 'LANDING',
  PLAYER = 'PLAYER',
  RSVP = 'RSVP'
}
