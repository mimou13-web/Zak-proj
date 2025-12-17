"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

export interface MovieItem {
  id: number;
  title: string;
  image: string;
}

interface Particle {
  id: number;
  left: string;
  top: string;
  delay: string;
  duration: string;
}

type MovieGridProps = {
  items: MovieItem[];
};

export default function MovieGrid({ items }: MovieGridProps) {
  const [hoveredMovie, setHoveredMovie] = useState<number | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Générer les particules uniquement côté client
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 15; i++) {
        newParticles.push({
          id: i,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          delay: `${Math.random() * 3}s`,
          duration: `${3 + Math.random() * 4}s`
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {items.map((movie) => (
          <div
            key={movie.id}
            className="group relative aspect-square overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 cursor-pointer"
            onMouseEnter={() => setHoveredMovie(movie.id)}
            onMouseLeave={() => setHoveredMovie(null)}
          >
            {/* Image de fond avec l'image réelle du film */}
            <div className="absolute inset-0">
              <Image
                src={movie.image}
                alt={movie.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Overlay sombre pour améliorer la lisibilité du texte */}
              <div className="absolute inset-0 bg-black/40" />
              
              {/* Effet de particules blanches (neige) */}
              {isClient && (
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-0 left-0 w-full h-full">
                    {particles.map((particle) => (
                      <div
                        key={particle.id}
                        className="absolute w-1.5 h-1.5 bg-white rounded-full animate-pulse"
                        style={{
                          left: particle.left,
                          top: particle.top,
                          animationDelay: particle.delay,
                          animationDuration: particle.duration
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              
            </div>

            {/* Contenu du film */}
            <div className="relative z-10 h-full flex flex-col justify-between p-4 text-white">
              {/* Titre et année */}
              <div className="text-center">
                <h3 className="text-sm md:text-base font-bold mb-1 drop-shadow-lg leading-tight">
                  {movie.title}
                </h3>
              </div>
              
            </div>

            {/* Overlay au survol - sans bouton "Regarder" */}
            {hoveredMovie === movie.id && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center transition-all duration-300 z-20">
                <div className="text-center text-white p-4">
                  <h3 className="text-lg font-bold mb-2">{movie.title}</h3>
                </div>
              </div>
            )}

            {/* Bordure brillante au survol */}
            <div className={`absolute inset-0 rounded-xl border-2 border-transparent transition-all duration-300 z-10 ${
              hoveredMovie === movie.id ? 'border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.3)]' : ''
            }`} />
          </div>
        ))}
      </div>
    </div>
  );
}
