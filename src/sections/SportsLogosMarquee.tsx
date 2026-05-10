import Image from 'next/image';

type LogoItem = {
  src: string;
  alt: string;
};

// Liste statique des logos sportifs basée sur les fichiers dans public/image sport
const sportLogos: LogoItem[] = [
  { src: '/image sport/bein sports.png', alt: 'Bein Sports' },
  { src: '/image sport/bloomberg.png', alt: 'Bloomberg' },
  { src: '/image sport/cbn.png', alt: 'CBN' },
  { src: '/image sport/espn.png', alt: 'ESPN' },
  { src: '/image sport/fox sport.png', alt: 'Fox Sport' },
  { src: '/image sport/hulhu.png', alt: 'Hulhu' },
  { src: '/image sport/nbtv.webp', alt: 'NBTV' },
  { src: '/image sport/Netflix-Symbol.png', alt: 'Netflix' },
];

export default function SportsLogosMarquee() {
  const track = [...sportLogos, ...sportLogos];

  if (sportLogos.length === 0) return null;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* Logos Marquee */}
      <div className="relative overflow-hidden rounded-full bg-white/95 shadow-xl ring-1 ring-black/5">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white/95 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white/95 to-transparent" />

        <div className="flex gap-12 py-4 animate-[marquee_30s_linear_infinite] will-change-transform">
          {track.map((logo, idx) => (
            <div key={idx} className="shrink-0 flex items-center">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
