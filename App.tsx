
import React, { useState, useEffect } from 'react';
import { Countdown } from './components/Countdown';
import { RegistrationForm } from './components/RegistrationForm';
import { AIAvatar } from './components/AIAvatar';
import { SpeakerCard } from './components/SpeakerCard';
import { SPEAKERS, EVENT_TITLE, EVENT_HOST } from './constants';

const App: React.FC = () => {
  const [isRegistered, setIsRegistered] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/event-bg/1920/1080" 
            className="w-full h-full object-cover brightness-50"
            alt="Event Background"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-blue-300 font-semibold tracking-widest uppercase mb-4 animate-fade-in">
            {EVENT_HOST} Presents
          </p>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            {EVENT_TITLE}
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 text-gray-200">
            Dating, Courtship, and Marriage. Wisdom for your journey.
          </p>
          
          <Countdown />
          
          <div className="mt-12">
            <a 
              href="#register" 
              className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-blue-50 transition-colors inline-block"
            >
              Secure Your Spot
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-bold mb-8 text-blue-900">Are you ready for an unforgettable experience?</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            Dive deep into the crucial themes that define our futures. Join us for a night of truth, fun, and fellowship. 
            No pressure, just purpose! Indeed, we see a glorious future ahead.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            {SPEAKERS.map((speaker, index) => (
              <SpeakerCard key={index} speaker={speaker} />
            ))}
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section id="register" className="py-24 bg-blue-50 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-serif font-bold text-blue-900">Register Now</h2>
              <p className="text-gray-500 mt-2">Join us on Friday, 13th Feb 2026 @ 10 PM</p>
            </div>
            
            {isRegistered ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Registration Successful!</h3>
                <p className="text-gray-600">See you at AG Oroazi. Get ready for transformation!</p>
                <button 
                  onClick={() => setIsRegistered(false)}
                  className="mt-8 text-blue-600 font-semibold hover:underline"
                >
                  Register another person
                </button>
              </div>
            ) : (
              <RegistrationForm onSuccess={() => setIsRegistered(true)} />
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="text-xl font-bold mb-2">Spotless Garment 301</h3>
            <p className="text-blue-300">Ikwerre District Youth Ministry</p>
          </div>
          <div className="text-center md:text-right">
            <p className="mb-1 font-semibold">AG Oroazi</p>
            <p className="text-blue-200">Friday, 13th February 2026 • 10:00 PM</p>
          </div>
        </div>
      </footer>

      {/* AI Assistant Bubble */}
      <AIAvatar />
    </div>
  );
};

export default App;
