"use client";

import { useState } from 'react';
import Image from 'next/image';

export interface MovieItem {
  id: number;
  title: string;
  image: string;
}

type MovieGridProps = {
  items: MovieItem[];
};

export default function MovieGrid({ items }: MovieGridProps) {
  const [hoveredMovie, setHoveredMovie] = useState<number | null>(null);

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

            </div>

            {/* Overlay au survol - sans texte */}
            {hoveredMovie === movie.id && (
              <div className="absolute inset-0 bg-black/20 transition-all duration-300 z-20" />
            )}

            {/* Bordure brillante au survol */}
            <div className={`absolute inset-0 rounded-xl border-2 border-transparent transition-all duration-300 z-10 ${hoveredMovie === movie.id ? 'border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.3)]' : ''
              }`} />
          </div>
        ))}
      </div>
    </div>
  );
}
