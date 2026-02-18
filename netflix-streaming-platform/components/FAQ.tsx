'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      question: 'What is Netflix?',
      answer: 'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There\'s always something new to discover, and new TV shows and movies are added every week!',
    },
    {
      id: 2,
      question: 'How much does Netflix cost?',
      answer: 'Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for the same monthly price. Plans range from EUR 8.99 to EUR 22.99 a month. No extra costs, no contracts.',
    },
    {
      id: 3,
      question: 'Where can I watch?',
      answer: 'Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, media streaming devices, and more.',
    },
    {
      id: 4,
      question: 'How do I cancel?',
      answer: 'Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.',
    },
    {
      id: 5,
      question: 'What can I watch on Netflix?',
      answer: 'Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.',
    },
    {
      id: 6,
      question: 'Is Netflix good for kids?',
      answer: 'The Netflix Kids experience is included with your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids are able to watch and block specific titles you don\'t want kids to see.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-black px-4 md:px-16 py-12 md:py-20 relative z-10">
      {/* Section Title */}
      <div className="max-w-4xl mx-auto mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-black text-white">
          Frequently Asked Questions
        </h2>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-2 max-w-4xl mx-auto">
        {faqs.map((faq, index) => (
          <div key={faq.id} className="group">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center justify-between p-4 md:p-6 bg-gray-800 hover:bg-gray-700 transition-all duration-300 group-hover:shadow-lg"
            >
              <span className="text-base md:text-xl font-semibold text-white text-left pr-4">
                {faq.question}
              </span>
              <svg
                className={`w-6 h-6 md:w-8 md:h-8 text-[#E50914] flex-shrink-0 transition-transform duration-300 ${
                  openIndex === index ? 'rotate-45' : ''
                }`}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
            </button>

            {/* Answer */}
            {openIndex === index && (
              <div className="bg-gray-900 border-t-2 border-gray-700 p-4 md:p-6 animate-in fade-in duration-300">
                <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 md:mt-16 max-w-4xl mx-auto text-center">
        <p className="text-lg text-gray-400 mb-6">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <input
            type="email"
            placeholder="Email address"
            className="w-full sm:flex-1 px-4 md:px-6 py-3 md:py-4 bg-gray-800 border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-base md:text-lg"
          />
          <button className="w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 bg-red-600 hover:bg-red-700 text-white text-lg md:text-xl font-bold rounded transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2 whitespace-nowrap">
            Get Started
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
