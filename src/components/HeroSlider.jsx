// src/components/HeroSlider.jsx

import React, { useState, useEffect, useCallback } from 'react';

// You can keep these icon components as they are
const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white bg-black bg-opacity-50 rounded-full p-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white bg-black bg-opacity-50 rounded-full p-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);

const HeroSlider = () => {
    const slides = [
        '/images/slider2.jpg',
        '/images/slider4.jpg',
        '/images/slider3.jpg',
    ];
    const [currentSlide, setCurrentSlide] = useState(0);

    // 👇 1. ADD THIS FUNCTION to handle going to the previous slide
    const prevSlide = useCallback(() => {
        const isFirstSlide = currentSlide === 0;
        const newIndex = isFirstSlide ? slides.length - 1 : currentSlide - 1;
        setCurrentSlide(newIndex);
    }, [currentSlide, slides.length]);

    // This is your existing function for the next slide
    const nextSlide = useCallback(() => {
        const isLastSlide = currentSlide === slides.length - 1;
        const newIndex = isLastSlide ? 0 : currentSlide + 1;
        setCurrentSlide(newIndex);
    }, [currentSlide, slides.length]);

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 5000);
        return () => clearInterval(slideInterval);
    }, [nextSlide]);

    return (
        <div className="relative w-full h-[300px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl shadow-lg">
            {slides.map((slide, index) => (
                <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
                    <img src={slide} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
                </div>
            ))}
            
            {/* 👇 2. This button can now correctly call the function */}
            <button onClick={prevSlide} className="absolute top-1/2 left-4 transform -translate-y-1/2 z-20" aria-label="Previous slide">
                <ChevronLeftIcon />
            </button>
            <button onClick={nextSlide} className="absolute top-1/2 right-4 transform -translate-y-1/2 z-20" aria-label="Next slide">
                <ChevronRightIcon />
            </button>
            
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                {slides.map((_, index) => (
                    <button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? 'bg-white' : 'bg-white/50'}`} aria-label={`Go to slide ${index + 1}`}></button>
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;