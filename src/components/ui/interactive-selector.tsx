"use client";

import React, { useState, useEffect } from 'react';
import { Image, Camera, Heart, Bookmark, Share2 } from 'lucide-react';

const InteractiveSelector = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);
  
  const options = [
    {
      title: "Archive 001",
      description: "@originalsstore.in",
      image: "https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=800&q=80",
      icon: <Image size={20} className="text-[#f4f1ea]" />,
      url: "https://www.instagram.com/originalsstore.in/reel/DNpnCC8J4Ei/"
    },
    {
      title: "Behind the Seams",
      description: "AOP Tote Production",
      image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80",
      icon: <Camera size={20} className="text-[#f4f1ea]" />,
      url: "https://www.instagram.com/originalsstore.in/p/DNpoF5pJ7Ul/"
    },
    {
      title: "The Ace Motif",
      description: "Design Process",
      image: "https://images.unsplash.com/photo-1628191140046-160bfba617c1?auto=format&fit=crop&w=800&q=80",
      icon: <Heart size={20} className="text-[#f4f1ea]" />,
      url: "https://www.instagram.com/originalsstore.in/reel/DNm4OBlpwV7/"
    },
    {
      title: "Studio Archives",
      description: "Unreleased Concepts",
      image: "https://images.unsplash.com/photo-1596558450250-ba20dd31c15c?auto=format&fit=crop&w=800&q=80",
      icon: <Bookmark size={20} className="text-[#f4f1ea]" />,
      url: "https://www.instagram.com/originalsstore.in/reel/DNm1QQ-p719/"
    },
    {
      title: "Culture Preserved",
      description: "Community Submissions",
      image: "https://images.unsplash.com/photo-1525926477800-7a3b10316ac6?auto=format&fit=crop&w=800&q=80",
      icon: <Share2 size={20} className="text-[#f4f1ea]" />,
      url: "https://www.instagram.com/originalsstore.in/p/DNm0qNcJtam/"
    }
  ];

  const handleOptionClick = (index: number, url: string) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    } else {
      // If clicking the already active panel, open the Instagram link!
      window.open(url, '_blank');
    }
  };

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    
    options.forEach((_, i) => {
      const timer = setTimeout(() => {
        setAnimatedOptions(prev => [...prev, i]);
      }, 180 * i);
      timers.push(timer);
    });
    
    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center py-24 bg-[#121212] font-sans text-[#f4f1ea]"> 
      {/* Header Section */}
      <div className="w-full max-w-2xl px-6 mb-12 text-center">
        <h2 className="text-sm uppercase tracking-[0.3em] text-[#c23a22] font-semibold mb-4">The Feed</h2>
        <a 
          href="https://www.instagram.com/originalsstore.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block hover:opacity-80 transition-opacity"
        >
          <h3 className="font-[family-name:var(--font-space-grotesk)] text-4xl tracking-tighter uppercase mb-4 text-[#fffff0] flex items-center justify-center gap-3">
            <Image size={32} />
            @ORIGINALSSTORE.IN
          </h3>
        </a>
        <p className="text-sm md:text-base text-[#f4f1ea]/60 max-w-xl mx-auto">
          Follow our archive curation process on Instagram.
        </p>
      </div>

      {/* Options Container */}
      <div className="flex w-full max-w-[1000px] h-[500px] px-6 items-stretch overflow-hidden relative">
        {options.map((option, index) => (
          <div
            key={index}
            className={`
              relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-in-out
            `}
            style={{
              backgroundImage: `url('${option.image}')`,
              backgroundSize: activeIndex === index ? 'auto 100%' : 'auto 120%',
              backgroundPosition: 'center',
              backfaceVisibility: 'hidden',
              opacity: animatedOptions.includes(index) ? 1 : 0,
              transform: animatedOptions.includes(index) ? 'translateX(0)' : 'translateX(-60px)',
              minWidth: '60px',
              minHeight: '100px',
              margin: 0,
              borderRadius: 0,
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: activeIndex === index ? '#f4f1ea' : '#f4f1ea/10',
              cursor: 'pointer',
              backgroundColor: '#1a1a1a',
              boxShadow: activeIndex === index 
                ? '0 20px 60px rgba(0,0,0,0.50)' 
                : '0 10px 30px rgba(0,0,0,0.30)',
              flex: activeIndex === index ? '7 1 0%' : '1 1 0%',
              zIndex: activeIndex === index ? 10 : 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              position: 'relative',
              overflow: 'hidden',
              willChange: 'flex-grow, box-shadow, background-size, background-position'
            }}
            onClick={() => handleOptionClick(index, option.url)}
          >
            {/* Shadow effect */}
            <div 
              className="absolute left-0 right-0 pointer-events-none transition-all duration-700 ease-in-out"
              style={{
                bottom: activeIndex === index ? '0' : '-40px',
                height: '120px',
                background: 'linear-gradient(to top, rgba(18,18,18,0.9), transparent)'
              }}
            ></div>
            
            {/* Label with icon and info */}
            <div className="absolute left-0 right-0 bottom-5 flex items-center justify-start h-12 z-10 pointer-events-none px-4 gap-4 w-full">
              <div className="min-w-[40px] max-w-[40px] h-[40px] flex items-center justify-center rounded-full bg-[#121212]/80 backdrop-blur-md border border-[#f4f1ea]/20 flex-shrink-0 flex-grow-0 transition-all duration-200">
                {option.icon}
              </div>
              <div className="text-[#f4f1ea] whitespace-pre relative overflow-hidden">
                <div 
                  className="font-[family-name:var(--font-space-grotesk)] uppercase tracking-wider text-lg transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)'
                  }}
                >
                  {option.title}
                </div>
                <div 
                  className="text-xs text-[#b5a642] tracking-widest uppercase mt-1 transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)'
                  }}
                >
                  {option.description}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InteractiveSelector;
