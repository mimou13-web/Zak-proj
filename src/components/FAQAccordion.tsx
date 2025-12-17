"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

type FAQ = { question: string; answer: string };

const questionColors = [
  "text-[#00E58F]", // Vert émeraude
  "text-[#00C2FF]", // Bleu cyan
  "text-[#A050FF]", // Violet fuchsia
  "text-[#FF6B35]", // Orange
  "text-[#FFD700]", // Or
  "text-[#FF69B4]", // Rose vif
  "text-[#00FF7F]", // Vert printemps
  "text-[#1E90FF]", // Bleu dodger
  "text-[#FF4500]", // Rouge-orange
  "text-[#32CD32]"  // Vert lime
];

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
	const [openIndex, setOpenIndex] = useState<number | null>(0);
	
	return (
		<div className="space-y-4">
			{faqs.map((f, idx) => {
				const open = openIndex === idx;
				const colorClass = questionColors[idx % questionColors.length];
				
				return (
					<div key={f.question} className="bg-white/5 ring-1 ring-white/10 rounded-xl overflow-hidden hover:ring-white/20 transition-all duration-300">
						<button
							onClick={() => setOpenIndex(open ? null : idx)}
							className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-white/5 transition-colors"
						>
							<span className={`text-2xl md:text-3xl font-bold ${colorClass} leading-tight`}>
								{f.question}
							</span>
							<div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center ring-1 ring-white/20">
								{open ? (
									<ChevronUp size={20} className="text-white" />
								) : (
									<ChevronDown size={20} className="text-white" />
								)}
							</div>
						</button>
						{open ? (
							<div className="px-6 pb-6">
								<div className="text-white/90 text-lg leading-relaxed font-medium">
									{f.answer}
								</div>
							</div>
						) : null}
					</div>
				);
			})}
		</div>
	);
}





