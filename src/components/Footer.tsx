
import React from 'react';
import { Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-astrea-dark-blue text-white">
      <div className="container mx-auto px-4 py-12">
        
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img 
                src="/lovable-uploads/5ee45b37-b896-4dd6-af5e-7569f716fc11.png" 
                alt="ASTREA CONTABILIDADE" 
                className="h-12 w-auto mb-4"
              />
              <p className="text-white/80 leading-relaxed">
                Contabilidade e Perícia com alto padrão técnico, ética e transparência.
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-serif">Nossos Serviços</h3>
            <ul className="space-y-2 text-white/80">
              <li>
                <a href="#servicos" className="hover:text-astrea-gold transition-colors">
                  Escrituração Contábil
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-astrea-gold transition-colors">
                  Assessoria Fiscal
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-astrea-gold transition-colors">
                  Planejamento Tributário
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-astrea-gold transition-colors">
                  Perícia Contábil
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-astrea-gold transition-colors">
                  Consultoria Empresarial
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-serif">Links Rápidos</h3>
            <ul className="space-y-2 text-white/80">
              <li>
                <a href="#inicio" className="hover:text-astrea-gold transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-astrea-gold transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-astrea-gold transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-astrea-gold transition-colors">
                  Localização
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-astrea-gold transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-serif">Contato</h3>
            <div className="space-y-3 text-white/80">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-astrea-gold mt-0.5" />
                <div>
                  <p>R. Afonso Taranto, 44</p>
                  <p>Sala 10 - Ribeirão Preto/SP</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-astrea-gold" />
                <a href="tel:+5516988038137" className="hover:text-astrea-gold transition-colors">
                  (16) 98803-8137
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-astrea-gold" />
                <a href="mailto:astreacontabilidade@gmail.com" className="hover:text-astrea-gold transition-colors">
                  astreacontabilidade@gmail.com
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Instagram className="w-5 h-5 text-astrea-gold" />
                <a 
                  href="https://www.instagram.com/astreacontabilidade/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-astrea-gold transition-colors"
                >
                  @astreacontabilidade
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="text-white/60 text-center md:text-left">
              <p>© {currentYear} ASTREA CONTABILIDADE. Todos os direitos reservados.</p>
            </div>

            {/* Business Hours */}
            <div className="text-white/60 text-center md:text-right">
              <p className="text-sm">
                <span className="text-astrea-gold">Horário:</span> Segunda a Sexta: 8h às 18h | Sábado: 8h às 12h
              </p>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-center text-white/70 text-sm italic max-w-4xl mx-auto leading-relaxed">
              "Nossa missão é oferecer soluções contábeis e periciais com alto padrão técnico, 
              atuando com ética, transparência e comprometimento, promovendo segurança contábil, 
              fiscal e financeira para o crescimento sustentável de nossos clientes e parceiros."
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
