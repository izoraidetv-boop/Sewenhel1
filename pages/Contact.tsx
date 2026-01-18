
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center py-20 px-4 md:px-20 animate-ritual">
      {/* Background with specific image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="h-full w-full bg-cover bg-center bg-no-repeat fixed"
          style={{ 
            backgroundImage: `linear-gradient(to bottom, rgba(5, 7, 8, 0.9), rgba(5, 7, 8, 0.4), rgba(5, 7, 8, 0.95)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuABH9dk63eG2hxCB5cypT_ysuFZ7kqRbeii6pIdjaQIv2OpGMFE7_bD-W1d7_PXDGVqAmNg6Q0TGExAyXnB0YY1trIDhy1HvD0u6kSK93XZ4G_-5g2CmDALitM_GzgBEszKowSTC6Ohvc5bNvS3iLnZN6w1BO-6692FbketohE_km7VGlAIyqS80IIqSAAJaakLE-lnlIjVlyOqRqgyAksejIr_J9dBkUS0c1u_ZOjHTWB37hbdOPyG6UM0XBMhFuFZoLlK4xciCJE')` 
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1000px] flex flex-col">
        <div className="text-center mb-16">
          <h1 className="text-dirty-white font-gothic tracking-[0.4em] text-5xl md:text-8xl font-bold leading-none mb-4 uppercase text-glow-pale">
            Contato
          </h1>
          <p className="text-gray-500 text-sm md:text-base font-bold tracking-[0.4em] uppercase">
            Underground Extreme Music
          </p>
        </div>

        <div className="mb-20 text-center group">
          <div className="inline-block relative">
            <p className="text-gray-500 text-[10px] tracking-[0.5em] uppercase mb-4 opacity-50 font-bold">Booking & Management</p>
            <a href="mailto:booking@sewenhel.com">
              <h2 className="text-dirty-white hover:text-white transition-all duration-500 tracking-[0.1em] text-2xl md:text-5xl font-light py-2 border-b border-white/5 hover:border-white/30 font-display">
                booking@sewenhel.com
              </h2>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 px-4">
          {[
            { label: 'Instagram', icon: 'photo_camera' },
            { label: 'Bandcamp', icon: 'album' },
            { label: 'Facebook', icon: 'public' },
            { label: 'Spotify', icon: 'play_circle' },
          ].map((social, idx) => (
            <a key={idx} href="#" className="group flex flex-col items-center justify-center gap-6 bg-black/40 backdrop-blur-md border border-white/5 hover:bg-black/60 hover:border-white/20 transition-all duration-700 py-12 text-center">
              <span className="material-symbols-outlined !text-[28px] text-gray-500 group-hover:text-pale-blue transition-colors">
                {social.icon}
              </span>
              <p className="text-gray-500 group-hover:text-dirty-white text-[10px] font-bold tracking-[0.4em] uppercase transition-colors">
                {social.label}
              </p>
            </a>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5 overflow-hidden">
          <div className="bg-black/60 backdrop-blur-md p-10 flex flex-col gap-3">
            <span className="font-bold text-gray-500 uppercase tracking-[0.3em] text-[10px]">Localização</span>
            <span className="text-lg tracking-[0.1em] text-dirty-white font-light">São Paulo, Brasil</span>
          </div>
          <div className="bg-black/60 backdrop-blur-md p-10 flex flex-col gap-3">
            <span className="font-bold text-gray-500 uppercase tracking-[0.3em] text-[10px]">Assessoria / Press</span>
            <span className="text-lg tracking-[0.1em] text-dirty-white font-light hover:text-white transition-colors cursor-pointer">
              press@sewenhel.com
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
