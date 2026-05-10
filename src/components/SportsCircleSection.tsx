'use client';
import { useState } from "react";
import Link from "next/link";
import SportsCircle from "./SportsCircle";

type SportsLogo = {
  src: string;
  alt: string;
  name: string;
  description: string;
  promotionalText: string;
  emoji: string;
};

export default function SportsCircleSection() {
  const [selectedLogo, setSelectedLogo] = useState<SportsLogo | null>(null);

  return (
    <div className="mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Sports Circle */}
        <div className="flex justify-center lg:justify-start">
          <SportsCircle onLogoSelect={setSelectedLogo} />
        </div>

        {/* Right: Promotional Content */}
        <div className="space-y-8">
          {selectedLogo ? (
            /* Selected logo promotional text */
            <div className="p-6 bg-gradient-to-r from-purple-800/90 to-blue-800/90 rounded-2xl border border-purple-400/30 backdrop-blur-sm shadow-xl">
              <div className="flex items-start gap-4">
                <div className="text-4xl">{selectedLogo.emoji}</div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-xl mb-3">{selectedLogo.name}</h4>
                  <p className="text-white/90 text-sm leading-relaxed mb-4">{selectedLogo.promotionalText}</p>
                  <button
                    onClick={() => setSelectedLogo(null)}
                    className="text-purple-300 hover:text-white transition-colors text-sm font-medium"
                  >
                    <span>← Back to list</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Default content */
            <>
              <div>
                <p className="text-purple-400 text-sm font-medium mb-2"><span>Sports Premium</span></p>
                <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
                  <span>Watch All Your Favorite Sports</span>
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  <span>
                    Enjoy access to thousands of premium sports
                     channels from around the world. From top European competitions to major international leagues, never miss an important match again.
                 </span>
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold"><span>Champions League</span></h4>
                    <p className="text-gray-400 text-sm"><span>All matches live in high-quality streaming.</span></p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold"><span>European Championships</span></h4>
                    <p className="text-gray-400 text-sm"><span>Premier League, La Liga, Serie A, Bundesliga, Ligue 1, and more.</span></p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold"><span>International Sports</span></h4>
                    <p className="text-gray-400 text-sm"><span>NBA, NFL, MLB, NHL and much more</span></p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold"><span>Premium Viewing Quality</span></h4>
                    <p className="text-gray-400 text-sm"><span>Available in 4K and HD with smooth, uninterrupted playback.</span></p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/#services"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  <span>Start Now</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
