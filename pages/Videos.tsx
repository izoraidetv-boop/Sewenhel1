
import React from 'react';
import { Video } from '../types';

const Videos: React.FC = () => {
  const videos: Video[] = [
    { title: 'Ecos do Subsolo', category: 'Live at Factory', year: '2023', duration: '04:32', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyPL2DT7BdHjsKGBGHvmTHYLot8ChiyyhyKPzWcRrdvMSuOtyBn0jpEejlUZH3RvzKNfC8MzcqGBoKizWTI8G3P6CqYSS4PktFhwWKxg1OgvfU-hvKJ9XfQeO7S8flFFoK0G7c0HXi8yJ9mZw-GaLV9Vq8ehbDCqyQDDS5Hd-cm0LKAoW3FkWZ3QwCCt5yzVOYrxXGVW_AN6-D9F-2G1GN8ZTtQhqmRpiBd48k0Tpcg0z9_FJ-MxuJjeAFOCQoI8yznRdbO_5Q7bs' },
    { title: 'Sangue Frio', category: 'Official Video', year: '2023', duration: '03:15', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjX-43q5yTymGVVhgeuwSxYyNcEfcdwj672gq8Bxb-BGVsuuKwJIMtSwDYAjPP8OFY8A-dmtYMcPRE3m8d8t2FfQ1LOO9V8axNfOhRzGgmNuzNYiUN93X6eQHF7NNgQ0WUIsmjo--1LGDjtXaNnnHln0081NcOnvmm8DwRRqXGYpJI77qTJzszHO3EVgIye726Wyf66OAPLnAfN9W25oRHCMbnyBokTZDfYxMfqvZznojEpLLQpUFu8bkEITP4Dy6P4pCbLzJrPck' },
    { title: 'Teaser: Inverno', category: 'Experimental', year: '2024', duration: '01:50', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvOtL98wbFXqgF6ahGN-y0j8UilCYgEXgUbn_uzVsmXYiAznsPQS-hxXKjBAEcOnGpS7MQQA_7ehD5X8tyfs_XWEbaK_pphhQ7gjWjHgGAJidliODeJGJ2XX-jm9XwVqmdMrDD0YoqN873aOFAF3uZXvE5TC-7ynbnP4Sc4Z4b3mn9avHycPOw1bNiBiPUGQdrpleJVuY2L_B0eOn2MsLh4u-vJT-RdwX1cbiy4uzw0ymvvHocFdsA02zUROPusz7V74OPVt8spXU' },
    { title: 'Abismo (Studio)', category: 'Live Session', year: '2022', duration: '05:12', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcgOQ7W1o01LPV_GbjJYODvtKfk7xVit0zGQrcG2MQWBgp1ZuwpS3e34Zq0zKm3A6CO7wAaNgpwCXa_sizIhbWgBhosM2gITIXmkB97CeOel38s8fKXloT4xKOCfJJG0VBNRtmWqcHoTdEh8SUuXbP4BoLdNsSDN5QbeKxBHdQRN_TUJqaAk8p-hC6WLLx01_rI4HiQ5Q2r0CyJBxRZs3pVHtHmlgQ4XfZziyMf3OVlWCG05PGd7Sz1hJ8tAzO4Eymkd63u1mA8dg' },
    { title: 'Tour Diaries I', category: 'Documentary', year: '2022', duration: '02:45', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMDHS-sgF-DiO7lYww609jfymIgQvlSGQKH_5m_l192IVxuszzU1qGOsd01mw-QBlU04ehH8y9ad6LxRJpyJppsVjMa2qTsmSqu0I6Hix-uZYro6GIkwazafYrsjGwU0uMFK2JnWDS8ztSXc8rExWPs88J1dMpUJaWaywZv0Vb1Ce6wX_EoiCfx5KYvgpWtYRQWrJM4bIuFZoqCiLhaB6a-NYERkCqe0UWRco3vt89FO6prQfDEoNSfPSeDnliojJ1Y2UU91vYDzc' },
    { title: 'Ruído Branco', category: 'Experimental', year: '2021', duration: '00:59', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0imCiNR0aCR5K_mDuEf0hFYgOsXk1nUxx7SqS5AZRUnqQM7iznfJl39CvLqJ5h385_OtlDVrBKMVfEUdcrjybJEbVQaIxT_eZLajMT8NtYnCxnIHLkA8DH3XImMIQgiHsSwNoufQntqz2EX0yKrjJz82Hhbp81C5Aq8pIlznD4dKDVqHmyYRA7d-L20AMFUeJW6_AQ0j-QbSPVngjXdIZ8DuauaZ0lr_St3Q-oLZNwKYu-XNzomju2k7VMaoaZmZFws4IkoOuzWA' },
  ];

  return (
    <div className="flex flex-col py-24 px-6 md:px-20 max-w-7xl mx-auto animate-ritual">
      <div className="flex flex-col gap-4 mb-20">
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-12 bg-pale-blue/40"></div>
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-pale-blue/80">Visual Archives</span>
        </div>
        <h1 className="text-6xl md:text-9xl font-bold leading-none tracking-tighter text-white uppercase font-display italic">
          VÍDEOS<span className="text-pale-blue/20">.</span>
        </h1>
        <p className="text-gray-500 text-sm md:text-base font-medium max-w-xl leading-relaxed tracking-wider mt-4">
          A manifestação visual da desolação. Fragmentos de pesadelos capturados em película.
        </p>
      </div>

      <div className="mb-20">
        <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-4">
          <div className="flex items-center gap-3">
            <span className="size-1 bg-pale-blue animate-pulse"></span>
            <h2 className="text-white text-[10px] font-bold tracking-[0.4em] uppercase">Última Transmissão</h2>
          </div>
          <span className="text-[9px] font-mono text-gray-600 tracking-[0.2em] uppercase">2024 Release Series</span>
        </div>
        <div className="group relative w-full aspect-video overflow-hidden border border-white/10 bg-black/40">
           <div 
            className="absolute inset-0 bg-cover bg-center grayscale group-hover:scale-105 transition-all duration-1000 opacity-40 group-hover:opacity-60"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC2NKN5pufqEvVdDPr3qnSfQA8ZkRCkVN0xFgeY-wq-GMKvDQMMUb79RUE6Rsb7czW4rqXDcPJKTH8aMAGfHhv2SPrhU38djD0B06gXz_JCjuKh4_luYn2qAlXjgqCzmXWfnL6cIdrIIwogNYv49u-IEWER8IliIPKX1-W-6R4BeQycyQJocb_Fq156r_IK8F1_gUVlX5K4PRjMCPTdnO3DaYOBQjhgHZmSmqQx8HRe0Qh3w2xh9fH_6BHzZJ1eapIE76nxwXck5MM')` }}
          />
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <button className="flex items-center justify-center size-20 md:size-28 border border-white/10 bg-black/40 backdrop-blur-sm text-white hover:bg-pale-blue/20 hover:border-pale-blue transition-all">
              <span className="material-symbols-outlined text-4xl md:text-6xl font-light ml-1">play_arrow</span>
            </button>
          </div>
          <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-10">
            <span className="text-pale-blue text-[10px] font-bold tracking-[0.4em] uppercase">Videoclipe Oficial</span>
            <h3 className="text-4xl md:text-7xl font-bold text-white tracking-tighter uppercase italic">Void Stare</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {videos.map((video, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative aspect-video overflow-hidden mb-6 border border-white/5 bg-black/40">
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${video.imageUrl}')` }}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all"></div>
              <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-pale-blue text-[9px] font-mono border border-white/5">
                {video.duration}
              </div>
            </div>
            <h4 className="text-sm font-bold text-gray-200 uppercase tracking-widest group-hover:text-pale-blue transition-colors">
              {video.title}
            </h4>
            <p className="text-gray-600 text-[9px] uppercase tracking-[0.2em]">
              {video.category} • {video.year}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
