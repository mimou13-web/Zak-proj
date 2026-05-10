"use client";

import Link from "next/link";
import { Calendar, Clock, User } from "lucide-react";

interface BlogCardProps {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  href: string;
  featured?: boolean;
}

export default function BlogCard({
  title,
  excerpt,
  category,
  author,
  date,
  readTime,
  href,
  featured = false,
}: BlogCardProps) {
  return (
    <Link href={href} className="group">
      <article className={`bg-gray-800/50 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 ${
        featured ? "md:col-span-2" : ""
      }`}>
        <div className="mb-4">
          <span className="inline-block bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-xs font-semibold px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
        
        <h3 className={`font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors ${
          featured ? "text-2xl" : "text-xl"
        }`}>
          {title}
        </h3>
        
        <p className="text-gray-300 text-sm mb-4 line-clamp-3">
          {excerpt}
        </p>
        
        <div className="flex items-center gap-4 text-gray-400 text-xs">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{readTime}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}



