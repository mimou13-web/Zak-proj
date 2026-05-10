"use client";

import { Check } from "lucide-react";

interface PricingCardProps {
  title: string;
  subtitle?: string;
  price: string;
  period?: string;
  features: string[];
  checkColor?: string;
  buttonStyle?: "primary" | "secondary";
  popular?: boolean;
  badge?: string;
  buttonHref?: string;
}

export default function PricingCard({
  title,
  subtitle,
  price,
  period = "",
  features,
  checkColor = "text-emerald-500",
  buttonStyle = "primary",
  popular = false,
  badge,
  buttonHref,
}: PricingCardProps) {
  const waText = encodeURIComponent(`Hello! I'm interested in the ${title} plan.`);
  const waHref = `https://wa.me/+447830742770?text=${waText}`;
  return (
    <div className="relative bg-gray-800/50 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 group">
      {(popular || badge) && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-to-r from-yellow-400 to-amber-500 text-black text-sm font-bold px-4 py-2 rounded-full whitespace-nowrap">
            <span>{badge || "Most Popular"}</span>
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        {subtitle && (
          <p className="text-yellow-400 text-sm mb-2">{subtitle}</p>
        )}
        <h3 className="text-2xl font-bold text-orange-500 mb-4">{title}</h3>
        <div className="mb-2">
          <span className="text-4xl font-bold text-white">{price}</span>
          <span className="text-gray-400 text-lg">{period}</span>
        </div>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className={`w-5 h-5 ${checkColor} mt-0.5 flex-shrink-0`} />
            <span className="text-gray-300 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="flex justify-center items-center mt-6">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition-all duration-200 transform hover:scale-105"
          title="Get Started on WhatsApp"
          aria-label={`Get started with ${title} on WhatsApp`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="20" height="20" fill="currentColor">
            <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.697 4.605 1.91 6.527L4 29l7.684-2.522A12.96 12.96 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.98 0-3.89-.516-5.547-1.494l-.393-.23-4.07 1.337 1.36-3.97-.257-.41A9.96 9.87 0 016 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.203-7.617c-.285-.143-1.687-.832-1.948-.93-.26-.098-.45-.143-.64.143-.19.285-.74.93-.905 1.127-.166.197-.33.222-.61.075-.285-.143-1.207-.44-2.3-1.393-.85-.76-1.426-1.7-1.594-1.99-.166-.285-.017-.44.124-.583.128-.127.285-.33.427-.495.142-.166.19-.285.285-.475.095-.19.048-.357-.024-.5-.072-.143-.64-1.553-.876-2.127-.232-.557-.468-.48-.64-.49-.166-.008-.357-.01-.548-.01-.19 0-.5.072-.76.36-.26.285-.995.98-.995 2.39 0 1.41 1.03 2.77 1.174 2.96.143.19 2.03 3.07 4.924 4.308.687.298 1.223.477 1.642.609.69.22 1.32.19 1.815.115.554-.082 1.687-.698 1.926-1.372.239-.674.239-1.252.166-1.372-.072-.12-.26-.19-.548-.333z" />
          </svg>
          <span>Get Started</span>
        </a>
      </div>
    </div>
  );
}


