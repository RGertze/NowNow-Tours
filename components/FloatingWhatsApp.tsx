import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingWhatsApp: React.FC = () => {
  const message = "Hi NowNow Tours & Safaris, I'd like to book a tour. Please send me the booking information.";

  return (
    <a
      href={`https://wa.me/264814525199?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
    >
      <FaWhatsapp size={28} />
    </a>
  );
};

export default FloatingWhatsApp;
