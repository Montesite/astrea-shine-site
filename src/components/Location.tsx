
import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const Location = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-astrea-blue mb-6 font-serif">
            Localização
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Estamos estrategicamente localizados em Ribeirão Preto para melhor atender você.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Map */}
          <div className="animate-slide-up">
            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.5741234567890!2d-47.8021234567890!3d-21.1881234567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDExJzE3LjIiUyA0N8KwNDgnMDcuNiJX!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização ASTREA CONTABILIDADE"
                className="w-full"
              ></iframe>
            </div>
            
            <div className="mt-6 text-center">
              <a 
                href="https://g.co/kgs/iHhvyYc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-astrea-blue text-white rounded-lg hover:bg-astrea-dark-blue transition-colors font-semibold"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Ver no Google Maps
              </a>
            </div>
          </div>

          {/* Location Info */}
          <div className="animate-fade-in">
            <div className="bg-astrea-light-blue rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-astrea-blue mb-8 font-serif">
                Informações de Localização
              </h3>

              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="bg-astrea-blue p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-astrea-blue mb-2">Endereço</h4>
                    <p className="text-gray-700 leading-relaxed">
                      R. Afonso Taranto, 44, Sala 10<br />
                      Ribeirão Preto - SP
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="bg-astrea-gold p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-astrea-dark-blue" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-astrea-blue mb-2">Telefone</h4>
                    <p className="text-gray-700">
                      <a href="tel:+5516988038137" className="hover:text-astrea-blue transition-colors">
                        (16) 98803-8137
                      </a>
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-4">
                  <div className="bg-astrea-blue p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-astrea-blue mb-2">Horário de Funcionamento</h4>
                    <div className="text-gray-700 space-y-1">
                      <p>Segunda a Sexta: 8h00 às 18h00</p>
                      <p>Sábado: 8h00 às 12h00</p>
                      <p>Domingo: Fechado</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="mt-8 p-6 bg-white rounded-xl border border-astrea-gold/30">
                <h4 className="text-lg font-semibold text-astrea-blue mb-2">Agende uma Visita</h4>
                <p className="text-gray-600 mb-4">
                  Venha conhecer nosso escritório e conversar pessoalmente sobre suas necessidades contábeis.
                </p>
                <a 
                  href="https://wa.me/5516988038137?text=Olá! Gostaria de agendar uma visita ao escritório da ASTREA CONTABILIDADE."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-astrea-gold text-astrea-dark-blue rounded-lg hover:bg-astrea-gold/90 transition-colors font-semibold"
                >
                  Agendar pelo WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
