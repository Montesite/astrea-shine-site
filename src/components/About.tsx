
import React from 'react';
import { Target, Eye, Heart } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-astrea-blue mb-6 font-serif">
            Sobre a ASTREA
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            Somos uma empresa de contabilidade e perícia comprometida em oferecer soluções 
            de alto padrão técnico, sempre pautadas pela ética e transparência.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          
          {/* Missão */}
          <div className="bg-astrea-light-blue rounded-2xl p-8 text-center animate-slide-up border border-astrea-blue/20 shadow-lg">
            <div className="bg-astrea-blue p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-astrea-blue mb-4 font-serif">Missão</h3>
            <p className="text-gray-800 leading-relaxed font-medium">
              Oferecer soluções contábeis e periciais com alto padrão técnico, atuando com ética, 
              transparência e comprometimento. Nosso propósito é promover segurança contábil, 
              fiscal e financeira, contribuindo de forma sustentável para o crescimento de nossos 
              clientes e parceiros.
            </p>
          </div>

          {/* Visão */}
          <div className="bg-white border-2 border-astrea-gold rounded-2xl p-8 text-center animate-slide-up shadow-lg">
            <div className="bg-astrea-gold p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <Eye className="w-8 h-8 text-astrea-dark-blue" />
            </div>
            <h3 className="text-2xl font-bold text-astrea-blue mb-4 font-serif">Visão</h3>
            <p className="text-gray-800 leading-relaxed font-medium">
              Ser referência em contabilidade e perícia na região de Ribeirão Preto, 
              reconhecida pela confiabilidade, inovação e impacto positivo nos negócios 
              que assessoramos.
            </p>
          </div>

          {/* Valores */}
          <div className="bg-astrea-blue rounded-2xl p-8 text-center animate-slide-up shadow-lg">
            <div className="bg-astrea-gold p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <Heart className="w-8 h-8 text-astrea-dark-blue" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 font-serif">Valores</h3>
            <div className="text-white leading-relaxed space-y-2">
              <p className="flex items-center justify-center mb-2 font-medium">
                <span className="w-2 h-2 bg-astrea-gold rounded-full mr-3"></span>
                <strong>Ética:</strong> Integridade e respeito às normas
              </p>
              <p className="flex items-center justify-center mb-2 font-medium">
                <span className="w-2 h-2 bg-astrea-gold rounded-full mr-3"></span>
                <strong>Excelência Técnica:</strong> Qualidade e precisão
              </p>
              <p className="flex items-center justify-center mb-2 font-medium">
                <span className="w-2 h-2 bg-astrea-gold rounded-full mr-3"></span>
                <strong>Transparência:</strong> Comunicação clara e honesta
              </p>
              <p className="flex items-center justify-center mb-2 font-medium">
                <span className="w-2 h-2 bg-astrea-gold rounded-full mr-3"></span>
                <strong>Responsabilidade:</strong> Cumprimento de prazos
              </p>
              <p className="flex items-center justify-center mb-2 font-medium">
                <span className="w-2 h-2 bg-astrea-gold rounded-full mr-3"></span>
                <strong>Valorização:</strong> Respeito às pessoas
              </p>
              <p className="flex items-center justify-center font-medium">
                <span className="w-2 h-2 bg-astrea-gold rounded-full mr-3"></span>
                <strong>Inovação:</strong> Busca contínua por melhorias
              </p>
            </div>
          </div>
        </div>

        {/* Diferenciais */}
        <div className="bg-gradient-to-r from-astrea-light-blue to-white rounded-3xl p-12 animate-scale-in border border-astrea-blue/20 shadow-lg">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-astrea-blue mb-4 font-serif">
              Nossos Diferenciais
            </h3>
            <p className="text-lg text-gray-700 font-medium">
              O que nos torna únicos no mercado contábil de Ribeirão Preto
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-astrea-blue text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg">
                1
              </div>
              <h4 className="text-lg font-bold text-astrea-blue mb-2">Alto Padrão Técnico</h4>
              <p className="text-gray-700 text-sm font-medium">Profissionais especializados e atualizados com as melhores práticas do mercado.</p>
            </div>

            <div className="text-center">
              <div className="bg-astrea-gold text-astrea-dark-blue rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg">
                2
              </div>
              <h4 className="text-lg font-bold text-astrea-blue mb-2">Atendimento Personalizado</h4>
              <p className="text-gray-700 text-sm font-medium">Cada cliente é único, por isso oferecemos soluções customizadas para suas necessidades.</p>
            </div>

            <div className="text-center">
              <div className="bg-astrea-blue text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg">
                3
              </div>
              <h4 className="text-lg font-bold text-astrea-blue mb-2">Tecnologia Avançada</h4>
              <p className="text-gray-700 text-sm font-medium">Utilizamos as melhores ferramentas tecnológicas para otimizar processos e resultados.</p>
            </div>

            <div className="text-center">
              <div className="bg-astrea-gold text-astrea-dark-blue rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg">
                4
              </div>
              <h4 className="text-lg font-bold text-astrea-blue mb-2">Compromisso com Prazos</h4>
              <p className="text-gray-700 text-sm font-medium">Cumprimos rigorosamente todos os prazos legais e compromissos assumidos.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
