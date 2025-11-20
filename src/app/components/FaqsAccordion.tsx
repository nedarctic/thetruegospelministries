'use client';

import { useState } from 'react';
import { FaAngleDown } from "react-icons/fa";
import { urbanist } from '../fonts';

type Faq = { question: string, answer: string };

interface FaqsAccordionProps {
  faqs: Faq[];
}

export const FaqsAccordion: React.FC<FaqsAccordionProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="w-full mt-10 lg:mt-20 mx-auto divide-y divide-gray-300 bg-black rounded-xl shadow-lg">
      {faqs.map((faq, index) => {
        const question = faq.question;
        const answer = faq.answer;
        const isOpen = openIndex === index;

        return (
          <div key={index}>
            <button
              onClick={() => toggleIndex(index)}
              className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-black hover:bg-gray-100 transition"
            >
              <span className={`${urbanist.className} text-lg lg:text-2xl font-black text-white`}>{question}</span>
              <FaAngleDown size={16} strokeWidth={3}
                className={`w-5 h-5 text-white transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <div
              className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-screen pb-4' : 'max-h-0'
              }`}
            >
              <p className={`${urbanist.className} text-md lg:text-xl text-white font-semibold`}>{answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
