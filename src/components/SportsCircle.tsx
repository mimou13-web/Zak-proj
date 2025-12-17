'use client';
import Image from 'next/image';
import { useState, useEffect } from 'react';

interface SportsCircleProps {
  onLogoSelect?: (logo: SportsLogo | null) => void;
}

type SportsLogo = {
  src: string;
  alt: string;
  name: string;
  description: string;
  promotionalText: string;
  emoji: string;
};

const sportsLogos: SportsLogo[] = [
  {
    src: '/Cyclephoto/championsleague.png',
    alt: 'Champions League',
    name: 'Champions League',
    description: 'The most prestigious European competition',
    promotionalText: '🏆 Experience the magic of the Champions League with IPTVPrimeGo! Watch every goal, every dribble, and every moment of glory live and in high quality. Don\'t let buffering ruin your experience - switch to our reliable streams today! #ChampionsLeague #IPTV 🏆📺',
    emoji: '🏆'
  },
  {
    src: '/Cyclephoto/Premier-League-Logo.png',
    alt: 'Premier League',
    name: 'Premier League',
    description: 'The most followed English championship',
    promotionalText: '⚽ Dive into the intensity of the Premier League with IPTVPrimeGo! Follow the action of all legendary clubs - Manchester United, Liverpool, Arsenal, Chelsea and more. Every match, every goal, every emotion live! #PremierLeague #IPTV ⚽📺',
    emoji: '⚽'
  },
  {
    src: '/Cyclephoto/la-liga-logo-vector-01.png',
    alt: 'La Liga',
    name: 'La Liga',
    description: 'The world-renowned Spanish championship',
    promotionalText: '🇪🇸 Experience the passion of Spanish football with IPTVPrimeGo! Watch Real Madrid, Barcelona, Atletico Madrid and all La Liga giants. Every El Clasico, every derby, every moment of magic live! #LaLiga #IPTV 🇪🇸📺',
    emoji: '🇪🇸'
  },
  {
    src: '/Cyclephoto/serie a.png',
    alt: 'Serie A',
    name: 'Serie A',
    description: 'The traditional Italian championship',
    promotionalText: '🇮🇹 Discover Italian calcio with IPTVPrimeGo! Follow Juventus, AC Milan, Inter, Napoli and all the greats of Italian football. Every match, every tactic, every passion live! #SerieA #IPTV 🇮🇹📺',
    emoji: '🇮🇹'
  },
  {
    src: '/Cyclephoto/BONDESLEGUA.webp',
    alt: 'Bundesliga',
    name: 'Bundesliga',
    description: 'The dynamic German championship',
    promotionalText: '🇩🇪 Dive into the intensity of the Bundesliga with IPTVPrimeGo! Watch Bayern Munich, Borussia Dortmund, RB Leipzig and all German champions. Every match, every goal, every victory live! #Bundesliga #IPTV 🇩🇪📺',
    emoji: '🇩🇪'
  },
  {
    src: '/Cyclephoto/ligue-1-vector-logo.png',
    alt: 'Ligue 1',
    name: 'Ligue 1',
    description: 'The French football championship',
    promotionalText: '🇫🇷 Support your French teams with IPTVPrimeGo! Watch PSG, Marseille, Lyon, Monaco and all Ligue 1 clubs. Every match, every goal, every emotion live! #Ligue1 #IPTV 🇫🇷📺',
    emoji: '🇫🇷'
  },
  {
    src: '/Cyclephoto/nba.jpg',
    alt: 'NBA',
    name: 'NBA',
    description: 'The most prestigious basketball league',
    promotionalText: '🏀 Don\'t miss any NBA game with IPTVPrimeGo! Watch LeBron James, Stephen Curry, Kevin Durant and all basketball stars. Every dunk, every 3-pointer, every legendary moment live! #NBA #IPTV 🏀📺',
    emoji: '🏀'
  },
  {
    src: '/Cyclephoto/-eredivisie-logo-eredivis.png',
    alt: 'Eredivisie',
    name: 'Eredivisie',
    description: 'The Dutch championship',
    promotionalText: '🇳🇱 Follow the Eredivisie with IPTVPrimeGo! Discover Dutch football talents - Ajax, PSV, Feyenoord and all legendary clubs. Every match, every talent, every passion live! #Eredivisie #IPTV 🇳🇱📺',
    emoji: '🇳🇱'
  },
  {
    src: '/Cyclephoto/nfl.png',
    alt: 'NFL',
    name: 'NFL',
    description: 'The top American football league',
    promotionalText: '🏈 Watch every touchdown and epic play from the NFL with reliable streams in HD. #NFL #IPTV',
    emoji: '🏈'
  },
  {
    src: '/Cyclephoto/Formula1.webp',
    alt: 'Formula 1',
    name: 'Formula 1',
    description: 'The pinnacle of motorsport',
    promotionalText: '🏎️ Experience every Grand Prix live in high quality. #F1 #IPTV',
    emoji: '🏎️'
  },
  {
    src: '/Cyclephoto/ufc.webp',
    alt: 'UFC',
    name: 'UFC',
    description: 'Ultimate Fighting Championship',
    promotionalText: '🥊 Don\'t miss any UFC Fight Night or PPV event live with IPTVPrimeGo. #UFC #IPTV',
    emoji: '🥊'
  }
];

export default function SportsCircle({ onLogoSelect }: SportsCircleProps) {
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const centerLogo = sportsLogos.find(l => l.name === 'Premier League') ?? sportsLogos[0];
  const surroundingLogos = sportsLogos.filter(l => l.name !== centerLogo.name);
  const ringLogos = surroundingLogos; // Tous les logos sur le grand anneau

  // Animation de rotation automatique
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovered) {
        setRotation(prev => (prev + 0.2) % 360);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [isHovered]);

  const handleLogoClick = (logo: SportsLogo) => {
    onLogoSelect?.(logo);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Cercle violet de fond */}
      <div 
        className="relative w-96 h-96 mx-auto"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Anneau violet épais et visible */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 via-fuchsia-600 to-purple-700 p-4 shadow-2xl">
          {/* Centre : reprend le gradient de la page pour simuler un anneau */}
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#201047] via-[#2a1f66] to-[#4b1f7a] relative">
            {/* Anneau violet plus épais et visible */}
            <div className="absolute inset-8 rounded-full border-4 border-purple-400/60 shadow-lg" />
          </div>
        </div>

        {/* Logo central - Champions League */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div 
            className="w-24 h-24 rounded-full bg-white/90 p-2 shadow-xl border-2 border-purple-300 cursor-pointer hover:scale-110 transition-transform duration-300"
            onClick={() => handleLogoClick(centerLogo)}
          >
            <Image
              src={centerLogo.src}
              alt={centerLogo.alt}
              width={80}
              height={80}
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        {/* Logos autour de l'anneau avec rotation */}
        <div 
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isHovered ? 'transform 0.5s ease-out' : 'none'
          }}
        >
          {/* Logos demandés sur le grand trait violet */}
          {ringLogos.map((logo, index) => {
            const angle = (index * 360) / ringLogos.length;
            // Rayon géométrique pour toucher le trait violet avec un léger débord pour l'espace
            const iconHalf = 28; // moitié d'une pastille ~56px
            const ringInset = 8; // doit correspondre à "inset-8" de l'anneau visible
            const radius = 192 - ringInset - iconHalf + 4; // +4px vers l'extérieur pour plus d'espace

            return (
              <div
                key={logo.name}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px) rotate(${-angle - rotation}deg)`,
                  transition: isHovered ? 'transform 0.5s ease-out' : 'none'
                }}
              >
                {/* Pastille blanche sur l'anneau */}
                <div 
                  className="w-14 h-14 rounded-full bg-white/95 p-2 shadow-lg border border-black/5 hover:scale-110 transition-transform duration-300 cursor-pointer"
                  onClick={() => handleLogoClick(logo)}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={40}
                    height={40}
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              </div>
            );
          })}

          {/* Plus d'anneau intérieur */}
        </div>

        {/* Effet de particules flottantes */}
        <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-purple-300/40 rounded-full animate-pulse"
              style={{
                top: `${20 + (i * 15)}%`,
                left: `${15 + (i * 12)}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: '2s'
              }}
            />
          ))}
        </div>
      </div>

      {/* Section Title */}
      <div className="text-center mt-8">
        <h3 className="text-2xl font-bold text-white mb-2">
          All Your Favorite Sports
        </h3>
        <p className="text-purple-200 text-sm">
          Click on a logo to discover our special offers!
        </p>
      </div>
    </div>
  );
}
