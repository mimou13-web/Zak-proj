import BlogCard from "@/components/BlogCard";
import Link from "next/link";
import { Tv, BookOpen, TrendingUp, Shield, Zap, Globe, Star, ArrowRight, Calendar, Clock, User } from "lucide-react";

export const metadata = {
  title: "Our Blog | PrimeGo",
};

const categories = [
  {
    name: "Technology",
    href: "/blog/articles/technology",
    icon: Zap,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/20",
    borderColor: "border-blue-500/30"
  },
  {
    name: "Comparison",
    href: "/blog/articles/comparison",
    icon: TrendingUp,
    color: "from-emerald-500 to-green-500",
    bgColor: "bg-emerald-500/20",
    borderColor: "border-emerald-500/30"
  },
  {
    name: "Tutorial",
    href: "/blog/articles/tutorial",
    icon: BookOpen,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/20",
    borderColor: "border-purple-500/30"
  },
  {
    name: "Sport",
    href: "/blog/articles/sport",
    icon: Globe,
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-500/20",
    borderColor: "border-orange-500/30"
  },
  {
    name: "Security",
    href: "/blog/articles/security",
    icon: Shield,
    color: "from-violet-500 to-indigo-500",
    bgColor: "bg-violet-500/20",
    borderColor: "border-violet-500/30"
  },
];

export default function BlogPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 ">

      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
      </div>

      {/* Enhanced Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-3 mb-6">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-300 mb-6">
          Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">Blog</span>
        </h1>

        <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
          Stay informed with the latest streaming trends, practical tutorials, and expert insights designed to enhance your viewing experience.
        </p>
      </div>

      {/* Enhanced Featured Article */}
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-xl transition-all duration-500 group-hover:blur-2xl" />

        <div className="relative rounded-3xl bg-gradient-to-r from-white/10 to-white/5 ring-1 ring-white/20 p-8 flex flex-col md:flex-row items-center gap-8 backdrop-blur-sm">
          <div className="md:w-1/2 space-y-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
                <Star className="h-3 w-3 mr-1" />
                Featured Article
              </span>

              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Calendar className="h-4 w-4" />
                <span>15 Jan 2026</span>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white leading-tight">
              How to Choose the Best Streaming Service in 2026
            </h2>

            <p className="text-white/80 text-lg leading-relaxed">
              Discover the key factors to consider when selecting a reliable, high-quality streaming service. This in-depth guide provides expert insights, practical tips, and clear recommendations tailored to your needs.
            </p>

            <div className="flex items-center gap-4 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>5 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>PrimeGo Editorial Team</span>
              </div>
            </div>

            <Link
              href="/blog/best-iptv-2024"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Read Article
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="md:w-1/2">
            <div className="relative w-full h-64 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-2xl flex flex-col items-center justify-center text-white/80 border border-emerald-500/30 overflow-hidden">
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-4 left-4 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <div className="absolute top-12 right-8 w-3 h-3 bg-cyan-400 rounded-full animate-pulse delay-100" />
                <div className="absolute bottom-8 left-8 w-2 h-2 bg-emerald-400 rounded-full animate-pulse delay-200" />
              </div>

              <Tv className="h-32 w-32 text-emerald-400 mb-4 drop-shadow-lg" />
              <p className="text-emerald-300 text-center font-medium">Complete & Updated Guide</p>
              <p className="text-emerald-200/70 text-sm text-center mt-1">Expert insights and practical tips</p>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Categories */}
      <div className="mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 mb-4">
            Explore Categories
          </h2>
          <p className="text-white/70 text-lg">Discover content tailored to your interests</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link key={cat.name} href={cat.href} className="group block focus:outline-none">
                <div className="relative">
                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl blur-xl transition-all duration-500 group-hover:blur-2xl ${cat.bgColor}`} />

                  <div className={`relative rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-6 border ${cat.borderColor} hover:border-white/40 transition-all duration-300 group-hover:scale-105 backdrop-blur-sm cursor-pointer`}>
                    <div className={`h-16 w-16 rounded-xl bg-gradient-to-r ${cat.color} flex items-center justify-center mb-4 mx-auto`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-white font-semibold text-center text-lg mb-2">{cat.name}</h3>
                    <p className="text-white/60 text-sm text-center">Latest articles & guides</p>

                    <div className="mt-4 flex items-center justify-center">
                      <ArrowRight className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
}
