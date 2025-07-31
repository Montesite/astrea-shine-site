
import React from 'react';

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = '5516988038137';
    const message = encodeURIComponent('Olá! Gostaria de saber mais sobre os serviços da ASTREA CONTABILIDADE.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="whatsapp-float group flex items-center justify-center"
      aria-label="Falar no WhatsApp com ASTREA CONTABILIDADE"
      title="Falar no WhatsApp"
    >
      <img 
        src="/lovable-uploads/9feadc47-de78-4076-8098-ca9dee170107.png" 
        alt="WhatsApp" 
        className="w-10 h-10 group-hover:scale-110 transition-transform duration-300"
      />
      
      {/* Pulse animation */}
      <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
      
      {/* Tooltip */}
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Falar no WhatsApp
        <div className="absolute left-full top-1/2 -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-800 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
      </div>
    </button>
  );
};

export default WhatsAppButton;
