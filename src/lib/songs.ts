import type { Song } from './types';

export const SAMPLE_SONGS: Song[] = [
  {
    id: '1',
    title: 'Sample Track',
    artist: 'Demo Artist',
    lyrics: [
      { text: "I'm tripping off the beat, the rhythm got me floating high", startTime: 0, endTime: 4 },
      { text: "Every word I speak is dripping gold, you can't deny", startTime: 4, endTime: 8 },
      { text: "They call me heat niner, I'm the one they wanna be", startTime: 8, endTime: 12 },
      { text: "My flow is soft and sweet but make you move so viscerally", startTime: 12, endTime: 16 },
    ]
  },
  {
    id: '2',
    title: 'Flow State',
    artist: 'Lyric Master',
    lyrics: [
      { text: "Started from the bottom now I'm here with all my people round", startTime: 0, endTime: 4 },
      { text: "Every step we took was calculated, never made a sound", startTime: 4, endTime: 8 },
      { text: "They were sleeping on us but we woke the whole city now", startTime: 8, endTime: 12 },
      { text: "From the underground to stadiums, we're the talk of the town", startTime: 12, endTime: 16 },
    ]
  },
  {
    id: '3',
    title: 'Midnight Rhymes',
    artist: 'Beat Poet',
    lyrics: [
      { text: "Palms are sweaty, knees weak, arms are heavy on the mic", startTime: 0, endTime: 4 },
      { text: "There's vomit on his sweater already, mom's spaghetti tonight", startTime: 4, endTime: 8 },
      { text: "He's nervous but on the surface he looks calm and ready to fight", startTime: 8, endTime: 12 },
      { text: "To drop bombs but he keeps on forgetting what he wrote down", startTime: 12, endTime: 16 },
    ]
  },
  {
    id: '4',
    title: 'Neon Lights',
    artist: 'Synth Wave',
    lyrics: [
      { text: "Under neon lights we come alive in the midnight hour", startTime: 0, endTime: 4 },
      { text: "Every heartbeat syncopated to the electric power", startTime: 4, endTime: 8 },
      { text: "The city never sleeps and neither do we when we're chasing dreams", startTime: 8, endTime: 12 },
      { text: "Riding on these laser beams through digital extremes", startTime: 12, endTime: 16 },
    ]
  },
  {
    id: '5',
    title: 'Crown Heavy',
    artist: 'King Verse',
    lyrics: [
      { text: "Heavy is the crown but I wear it like a fitted cap", startTime: 0, endTime: 4 },
      { text: "Every bar I drop is seismic, put the game up on the map", startTime: 4, endTime: 8 },
      { text: "They say pressure makes diamonds, I been shining through the storm", startTime: 8, endTime: 12 },
      { text: "Came up from the underground now royalty is my new form", startTime: 12, endTime: 16 },
    ]
  },
];

export function getRandomSong(excludeIds: string[] = []): Song {
  const available = SAMPLE_SONGS.filter(s => !excludeIds.includes(s.id));
  if (available.length === 0) return SAMPLE_SONGS[Math.floor(Math.random() * SAMPLE_SONGS.length)];
  return available[Math.floor(Math.random() * available.length)];
}

export function getSongById(id: string): Song | undefined {
  return SAMPLE_SONGS.find(s => s.id === id);
}
