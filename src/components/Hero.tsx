
import React from 'react';
import { Shield, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(/lovable-uploads/bbd82789-bb91-4d68-8fc6-32adcc52b11a.png)' 
        }}
      ></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-astrea-blue/90 via-astrea-dark-blue/85 to-astrea-blue/90"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="text-white animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6 leading-tight text-white">
              <span className="text-astrea-gold">ASTREA</span><br />
              CONTABILIDADE
            </h1>
            
            <p className="text-xl lg:text-2xl mb-8 text-white font-medium leading-relaxed">
              Contabilidade e Perícia com <span className="text-astrea-gold font-bold">alto padrão técnico</span>
            </p>
            
            <p className="text-lg mb-12 text-white/95 font-medium leading-relaxed max-w-lg">
              Oferecemos soluções contábeis e periciais com ética, transparência e comprometimento, 
              promovendo segurança contábil, fiscal e financeira para o crescimento do seu negócio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToContact}
                size="lg"
                className="bg-astrea-gold hover:bg-astrea-gold/90 text-astrea-dark-blue font-bold px-8 py-4 text-lg shadow-lg"
              >
                Fale Conosco
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white/10 hover:text-white hover:border-white px-8 py-4 text-lg font-semibold shadow-lg backdrop-blur-sm bg-white/5"
                onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Conheça Mais
              </Button>
            </div>
          </div>

          {/* Right Content - Features */}
          <div className="animate-slide-up">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-8 border border-white/30 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-8 font-serif">
                Por que escolher a ASTREA?
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-astrea-gold/30 p-3 rounded-lg">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Ética e Transparência</h3>
                    <p className="text-white/95 font-medium">Atuação com integridade e comunicação clara com nossos clientes.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-astrea-gold/30 p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Excelência Técnica</h3>
                    <p className="text-white/95 font-medium">Compromisso com qualidade, precisão e atualização constante.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-astrea-gold/30 p-3 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Responsabilidade</h3>
                    <p className="text-white/95 font-medium">Cumprimento rigoroso de prazos e compromissos legais.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-astrea-gold/30 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Valorização das Pessoas</h3>
                    <p className="text-white/95 font-medium">Respeito e valorização de clientes, colaboradores e parceiros.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
