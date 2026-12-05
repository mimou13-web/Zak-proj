'use client';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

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
    promotionalText: '🏆 Experience the magic of the Champions League with iptvprimego! Watch every goal, every dribble, and every moment of glory live and in high quality. Don\'t let buffering ruin your experience - switch to our reliable streams today! #ChampionsLeague #Streaming 🏆📺',
    emoji: '🏆'
  },
  {
    src: '/Cyclephoto/Premier-League-Logo.png',
    alt: 'Premier League',
    name: 'Premier League',
    description: 'The most followed English championship',
    promotionalText: '⚽ Experience the excitement of the Premier League with iptvprimego! Follow all the top clubs — Manchester United, Liverpool, Arsenal, Chelsea, and many more. Watch every match live, every goal, every moment in high quality! ⚽📺',
    emoji: '⚽'
  },
  {
    src: '/Cyclephoto/la-liga-logo-vector-01.png',
    alt: 'La Liga',
    name: 'La Liga',
    description: 'The world-renowned Spanish championship',
    promotionalText: 'Experience the passion of top–level Spanish football with iptvprimego! Watch iconic clubs like FC Barcelona, Real Madrid, and Atlético Madrid battle for glory in one of Europe’s most exciting leagues. Every match, every rivalry, every thrilling moment live and in great quality!',
    emoji: ''
  },
  {
    src: '/Cyclephoto/serie a.png',
    alt: 'Serie A',
    name: 'Serie A',
    description: 'The traditional Italian championship',
    promotionalText: 'Discover the excitement of top–level Italian football with iptvprimego! Follow legendary clubs like Juventus, AC Milan, Inter Milan, Napoli, and many others as they compete in one of Europe’s most prestigious leagues. Catch every match live — every goal, every tactical moment, every passion-filled showdown! 🇮🇹📺',
    emoji: ''
  },
  {
    src: '/Cyclephoto/BONDESLEGUA.webp',
    alt: 'Bundesliga',
    name: 'Bundesliga',
    description: 'The dynamic German championship',
    promotionalText: 'Experience the intensity of German football with iptvprimego! Watch top clubs like Bayern Munich, Borussia Dortmund, RB Leipzig and other Bundesliga powerhouses. Enjoy every match, every goal, and every thrilling victory live in high quality! 📺',
    emoji: ''
  },
  {
    src: '/Cyclephoto/ligue-1-vector-logo.png',
    alt: 'Ligue 1',
    name: 'Ligue 1',
    description: 'The French football championship',
    promotionalText: 'Experience the excitement of French football with iptvprimego! Watch top clubs like Paris Saint-Germain, Marseille, Lyon, Monaco, and all Ligue 1 teams. Enjoy every match, every goal, and every unforgettable moment live in high quality! 📺',
    emoji: '🇫🇷'
  },
  {
    src: '/Cyclephoto/nba.jpg',
    alt: 'NBA',
    name: 'NBA',
    description: 'The most prestigious basketball league',
    promotionalText: 'Experience the thrill of the NBA with iptvprimego! Watch top stars like LeBron James, Stephen Curry, Kevin Durant and the biggest names in basketball. Enjoy every game, every dunk, and every unforgettable moment live in high quality! 🏀📺',
    emoji: '🏀'
  },
  {
    src: '/Cyclephoto/-eredivisie-logo-eredivis.png',
    alt: 'Eredivisie',
    name: 'Eredivisie',
    description: 'The Dutch championship',
    promotionalText: 'Follow top-level Dutch football with iptvprimego! Watch exciting matches featuring legendary clubs like Ajax Amsterdam, PSV Eindhoven, and Feyenoord Rotterdam, plus many others from the Netherlands’ premier football league. Enjoy every game, every talent, and every thrilling moment live in high quality! 🇳🇱📺',
    emoji: ''
  },
  {
    src: '/Cyclephoto/nfl.png',
    alt: 'NFL',
    name: 'NFL',
    description: 'The top American football league',
    promotionalText: '🏈 Experience every touchdown and every big play from the NFL with smooth, high-quality streaming. Enjoy all the action, all the drama, and every unforgettable moment live in HD.',
    emoji: '🏈'
  },
  {
    src: '/Cyclephoto/Formula1.webp',
    alt: 'Formula 1',
    name: 'Formula 1',
    description: 'The pinnacle of motorsport',
    promotionalText: '🏎️ Enjoy every Grand Prix live with smooth, high-quality streaming — from qualifying to race day, feel all the speed, tension, and excitement in real time.',
    emoji: '🏎️'
  },
  {
    src: '/Cyclephoto/ufc.webp',
    alt: 'UFC',
    name: 'UFC',
    description: 'Ultimate Fighting Championship',
    promotionalText: '🥊 Catch every UFC Fight Night and major event live in high quality. Experience all the intensity, knockouts, and championship action with smooth, uninterrupted viewing.',
    emoji: '🥊'
  }
];

export default function SportsCircle({ onLogoSelect }: SportsCircleProps) {
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: "200px",
      threshold: 0.05,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isHovered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      setRotation(prev => (prev + 0.6) % 360);
    }, 80);

    return () => clearInterval(interval);
  }, [isVisible, isHovered]);

  const centerLogo = sportsLogos.find(l => l.name === 'Premier League') ?? sportsLogos[0];
  const surroundingLogos = sportsLogos.filter(l => l.name !== centerLogo.name);
  const ringLogos = surroundingLogos; // Tous les logos sur le grand anneau

  const handleLogoClick = (logo: SportsLogo) => {
    onLogoSelect?.(logo);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={containerRef}>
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
