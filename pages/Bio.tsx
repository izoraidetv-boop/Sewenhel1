
import React from 'react';

const Bio: React.FC = () => {
  const members = [
    { name: 'Vorath', role: 'Vocal / Noise', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBC_2KncDfcShvRfmsdJqYEzXu7RPhVAqq6td11iCocLGBA7xgj5fHu0aGFp7Zf1C9G01I2OJycNMuP2L6kCK6uP-KA1OYeAJKD694dJ10t5DodCIhA-eCq6f07N6aOkvkauAmspK2ZIP1Yr-Ge_q_XXeaJ4eCaLLLJbp5gx06KS7HbNLSbVGK1iQQutbeMFnTSDLCpD-izN5ao0fU7ob66wu9t8ARdj5EoAVhrj1mf6Cfj2iFH4QF-Z7GU_uwrPaOluZogQ4li9d8' },
    { name: 'Kael', role: 'Guitarra', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvbVtpYDBDaaWaJtYk_DViS1pVMDF5mEgCKhhacaGA-yfFiWp7gTdHM_gD40LEMaA3OzKNuG4rWOcnBrjnd7RR4Z9PUdQb2AOk2rToDanV_c38XUwthoWerHQe53g-xiWBuVnrXh24MHTUK0ma4HKlKCfGc8AwKjzulpD98eDzuUhfNrU9zZ3AG71OxtwJNaQmj-eoksPYzsVeNjGi_LToh81NRhVqvn8u4iizqSnVFC1nVJ8Zi1Z7Lf_ZrRio-f94Ayn_kntt1wE' },
    { name: 'Mör', role: 'Baixo', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvk4Cp5bbVv5V86vzrclpvdB-cG3OkIVKNa9ahXBIHTVSlPiOeQE1PZBZGRKa8qaWZQe_npOLwudP7pBwX9-uGk2Z-9Urv3pxbZmdylDVV4DnQaZvMJVpevx4sWy9mGo2-jQCwH4fss-g-vfMCKGg_MFucA8WWK6C-RmIHXdu3y1uETt1ZT7ctSXMVdBN-Bf6FW7d7tu8fSxuFzvILLGdbrPDb2tJJmDiPM2qmy_9VnaN6cuTbk-PAWp-fI2FtwYU4ijgSyETjiyk' },
    { name: 'Drax', role: 'Bateria', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiY6mvdK6nF-1NSWanE7mmSl48j7c5VjxfCf8r_L-PoLUWa5F-2bjXFMIwICiWVI-SPVNh5Xa6AovkzZVdD5x1jUVSazDrj0YLpSuL5ds0i4pf_7RlsFuPQD1qMqHyI3qSbDvUJI-xC1Q9sSBbWVSVZS4uEQiYGaDVrbDwigsyiKcAsByBGIwX7n6ELfJ0WrY3KkAp4CA1Rg_Zy2CR1ULVSwq4pb1bDdlUBsom5fqQp77ipAx4MM5-FMW_JR-QMjq41-KvJfObZSs' },
  ];

  return (
    <div className="flex flex-col gap-16 px-6 md:px-20 py-20 max-w-[1280px] mx-auto animate-ritual">
      {/* Manifesto Section */}
      <section className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch bg-black/70 p-8 md:p-16 border border-white/10 shadow-2xl">
        <div className="flex-1 flex flex-col justify-center border-l-4 border-primary pl-6 lg:pl-10">
          <h2 className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">O Manifesto</h2>
          <h3 className="text-white text-3xl md:text-5xl font-bold leading-tight tracking-tight uppercase font-gothic">
            NÃO SOMOS APENAS UMA BANDA. SOMOS UM EXPURGO SONORO.
          </h3>
        </div>
        <div className="flex-1 flex flex-col justify-center gap-6">
          <p className="text-gray-300 text-base md:text-xl leading-relaxed font-light font-body">
            Rejeitamos a polidez da música comercial em favor de uma parede de som agressiva e visceral. Nossa identidade é forjada no caos, buscando na dissonância a nossa verdadeira harmonia.
          </p>
          <p className="text-muted-blue/80 text-base md:text-xl leading-relaxed font-light font-body italic">
            Cada riff é um ataque, cada batida uma sentença. Sewenhel nasceu para incomodar, para trazer à tona o que se esconde nas sombras da psique humana.
          </p>
        </div>
      </section>

      {/* Identity Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: 'waves', title: 'Sludge', desc: 'Ritmos lentos, pesados e arrastados que criam uma atmosfera sufocante.' },
          { icon: 'skull', title: 'Blackened Death', desc: 'Ferocidade técnica do death metal com a atmosfera gélida do black metal.' },
          { icon: 'noise_control_off', title: 'Industrial Noise', desc: 'Texturas corrosivas, feedback e samples metálicos dissonantes.' },
        ].map((item, idx) => (
          <div key={idx} className="group flex flex-col gap-6 border border-white/5 bg-black/80 backdrop-blur-md p-8 transition-all duration-500 hover:border-primary/40">
            <div className="text-primary group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined !text-[48px]">{item.icon}</span>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-white text-xl font-bold uppercase tracking-widest">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-body">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Band Members */}
      <section className="flex flex-col gap-10">
        <div className="flex justify-between items-end border-b border-white/10 pb-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-white text-3xl md:text-4xl font-black uppercase tracking-widest">Formação</h2>
            <div className="h-1 w-20 bg-primary"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, idx) => (
            <div key={idx} className="group relative aspect-[3/4] overflow-hidden bg-black/40 border border-white/10">
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                style={{ backgroundImage: `url('${member.img}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white font-bold text-xl uppercase tracking-tighter">{member.name}</h3>
                <p className="text-primary text-xs font-black tracking-widest uppercase mt-1">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Bio;
