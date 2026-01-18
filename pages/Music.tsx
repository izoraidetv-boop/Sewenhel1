
import React from 'react';
import { Album } from '../types';

const Music: React.FC = () => {
  const albums: Album[] = [
    {
      title: 'Abyssal Scream',
      year: '2023',
      type: 'Full-Length',
      genre: 'Death/Black Metal',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5aYhbY_mgKdSIWk_IVvVXGr8165cABCEuP2vRcj_IuDPJYgyA-rlL7nqmoCAF7XdaF8I_5hE-H08mG3c7mLTEUeP5hNayARz0RO7bT1A4R02gtQEfiDYzIM53oQ_KZRCMgcHc7gegbCTlPtfHg7NFrVt9sKT2mXUl0QTER2UFpCgvKX3a_Z0nApi9naX6rmFEsGtlJyOzQ_zsTUA6COu7VPKevwgWT6cVZm77o7exPTVwiG_RL_cHYfl0T816QXYG4t1YncBPo7o',
      isNew: true,
      tracks: [
        { title: 'Intro - The Descent', duration: '02:14' },
        { title: 'Void of Silence', duration: '04:32' },
        { title: 'Abyssal Scream', duration: '05:45' },
        { title: 'Chains of Misery', duration: '03:59' },
      ],
    },
    {
      title: 'Raw Hatred',
      year: '2021',
      type: 'EP',
      genre: 'Grindcore',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKZAMEYdqVfyAi3rF_zaET9ykVMP4rG7s-znf0iim9Kf1DFTPhkw2yLzyHnQBcrqITJTSFwHSkbWn1mr2TZJh69PP2PHydivzT4ONpQX8tu6XPGgTLm0QTYTo7YxkTkL4980FuzXo5iLw7R5qE9HzoS6GK8mp_rXWWNDyt3JvivAqc5xJiGY3NRo1A7o0gUqEKs7Gyx52mer2lhh_qKfXUn0DjhYGIrP0wWBOrciokKqHLF9OvbjXOMlS8zLXxN6NexcKJWhnT8SY',
      tracks: [
        { title: 'Pure Hate', duration: '01:45' },
        { title: 'Rusty Blades', duration: '02:10' },
        { title: 'Scum of the Earth', duration: '03:15' },
      ],
    },
    {
      title: 'Demo MMXX',
      year: '2020',
      type: 'Demo Tape',
      genre: 'Raw Black Metal',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDebHpE9WbAkQv5cKXK8LTUKuJpxP67YAUbAyYm9Kl4eYzzeE-7fMUUzR9nX23ijq6xB4UWA_TzH0BCzXNrkFK6L8bmy6Y5lpDahRYvCd6N0pZG8vv16kUNY9ISTPeSIAl6G4ar2lxBlbO3ImCwIbGDYiwTK6yB8a5J1t84AsxA8c4Iys0LED2wAPpm1uskdulYKRyXxjgCi8_9_Q171wmfgXM0JQT1EJgvFVWcivpDzMQ7hMlhktHsdW4Kc-04i9FnKsREexmF1kM',
      tracks: [
        { title: 'Ritual (Demo)', duration: '03:33' },
        { title: 'Eternal Frost', duration: '04:12' },
      ],
    },
  ];

  return (
    <div className="flex flex-col items-center py-24 px-6 md:px-20 max-w-[1200px] mx-auto animate-ritual">
      <div className="w-full mb-16 border-l border-primary/40 pl-8">
        <h1 className="text-6xl md:text-8xl font-black uppercase leading-none tracking-tighter text-white font-gothic">
          Discografia
        </h1>
        <p className="text-primary/70 text-sm md:text-base font-medium tracking-[0.2em] uppercase italic mt-2">
          A cronologia do caos. Explore os sons do abismo.
        </p>
      </div>

      <div className="w-full flex flex-col gap-12">
        {albums.map((album, idx) => (
          <article 
            key={idx} 
            className="group relative flex flex-col lg:flex-row gap-8 lg:gap-16 border border-white/5 bg-black/40 p-6 lg:p-10 backdrop-blur-md hover:border-primary/30 transition-all duration-500"
          >
            <div className="w-full lg:w-[350px] shrink-0">
              <div className="relative aspect-square w-full overflow-hidden bg-black ring-1 ring-white/10 group-hover:ring-primary/40 transition-all duration-500">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 filter grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                  style={{ backgroundImage: `url('${album.imageUrl}')` }}
                />
                {album.isNew && (
                  <div className="absolute top-0 left-0 bg-primary text-black text-[10px] font-black px-3 py-1 uppercase tracking-widest">
                    Novo
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col flex-1">
              <div className="mb-8">
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-2 group-hover:text-primary transition-colors">
                  {album.title}
                </h3>
                <div className="flex items-center gap-4 text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em]">
                  <span>{album.year}</span>
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span>{album.type}</span>
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span className="text-primary/80 italic">{album.genre}</span>
                </div>
              </div>
              <div className="flex-1 mb-10">
                <ul className="space-y-1">
                  {album.tracks.map((track, tIdx) => (
                    <li key={tIdx} className="group/track flex items-center gap-4 py-2 border-b border-white/5 hover:border-primary/20 transition-colors">
                      <span className="text-primary font-mono text-xs opacity-50">{(tIdx + 1).toString().padStart(2, '0')}</span>
                      <span className="text-sm font-medium tracking-wider text-gray-300 group-hover/track:text-white transition-colors">
                        {track.title}
                      </span>
                      <span className="ml-auto text-gray-500 text-[10px] font-mono">{track.duration}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-2 bg-primary text-black px-6 py-2 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white transition-colors">
                  <span className="material-symbols-outlined text-sm">play_arrow</span>
                  Spotify
                </button>
                <button className="flex items-center gap-2 border border-white/20 text-white px-6 py-2 text-[10px] font-black uppercase tracking-[0.2em] hover:border-primary hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-sm">shopping_cart</span>
                  Bandcamp
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Music;
