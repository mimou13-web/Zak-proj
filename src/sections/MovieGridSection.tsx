import MovieGrid, { MovieItem } from '@/components/MovieGrid';
import fs from 'fs';
import path from 'path';

function getImagesFromPublic(): MovieItem[] {
  const imagesDir = path.join(process.cwd(), 'public', 'image');
  let files: string[] = [];
  try {
    files = fs.readdirSync(imagesDir);
  } catch {
    files = [];
  }

  const allowed = new Set(['.png', '.jpg', '.jpeg', '.webp', '.jfif']);

  const items: MovieItem[] = files
    .filter((file) => allowed.has(path.extname(file).toLowerCase()))
    .map((file, index) => {
      const base = path.parse(file).name;
      const title = base.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
      return {
        id: index + 1,
        title,
        image: `/image/${file}`
      } as MovieItem;
    });

  return items;
}

export default function MovieGridSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Enjoy Watching now Movies, Series, Shows, Anime and More
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover our collection of the most popular movies and TV shows. 
            A grid of square images showcasing the best content of the moment.
          </p>
        </div>

        {/* Movies Grid */}
        <MovieGrid items={getImagesFromPublic()} />
      </div>
    </section>
  );
}
