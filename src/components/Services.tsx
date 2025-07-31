
import React from 'react';
import { Calculator, FileText, TrendingUp, Shield, Users, Briefcase } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Services = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const contabilityServices = [
    {
      icon: <Calculator className="w-8 h-8" />,
      title: "Escrituração Contábil",
      description: "Registro completo e preciso de todas as operações da sua empresa, garantindo conformidade legal e informações confiáveis."
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Assessoria Fiscal",
      description: "Acompanhamento das obrigações fiscais, cálculo e recolhimento de tributos, sempre em conformidade com a legislação vigente."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Planejamento Tributário",
      description: "Estratégias legais para otimização da carga tributária, maximizando a economia fiscal do seu negócio."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Departamento Pessoal",
      description: "Gestão completa de recursos humanos, folha de pagamento, benefícios e cumprimento das obrigações trabalhistas."
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Abertura de Empresas",
      description: "Consultoria especializada na constituição de empresas, escolha do regime tributário ideal e formalização de negócios."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Consultoria Empresarial",
      description: "Orientação estratégica para tomada de decisões, análises financeiras e melhorias nos processos empresariais."
    }
  ];

  const periciasServices = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Perícia Contábil Judicial",
      description: "Elaboração de laudos técnicos para processos judiciais, com análise detalhada e fundamentação técnica sólida."
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Perícia Extrajudicial",
      description: "Avaliações e análises contábeis para resolução de conflitos fora do âmbito judicial, com imparcialidade e precisão."
    },
    {
      icon: <Calculator className="w-8 h-8" />,
      title: "Avaliação de Empresas",
      description: "Determinação do valor patrimonial e econômico de empresas para fins de fusão, aquisição ou sucessão."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-astrea-blue mb-6 font-serif">
            Nossos Serviços
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            Oferecemos um portfólio completo de serviços contábeis e periciais, 
            sempre com excelência técnica e compromisso com seus resultados.
          </p>
        </div>

        {/* Contabilidade Services */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-astrea-blue mb-4 font-serif">Contabilidade</h3>
            <p className="text-lg text-gray-700 font-medium">Soluções completas para a gestão contábil do seu negócio</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {contabilityServices.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 animate-slide-up border border-gray-200">
                <div className="bg-astrea-light-blue p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 text-astrea-blue">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-astrea-blue mb-4 font-serif">{service.title}</h4>
                <p className="text-gray-700 leading-relaxed font-medium">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Perícia Services */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-astrea-blue mb-4 font-serif">Perícia</h3>
            <p className="text-lg text-gray-700 font-medium">Laudos técnicos especializados com rigor científico e imparcialidade</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {periciasServices.map((service, index) => (
              <div key={index} className="bg-astrea-blue rounded-2xl p-8 text-white hover:bg-astrea-dark-blue transition-all duration-300 hover:transform hover:scale-105 animate-slide-up shadow-lg">
                <div className="bg-astrea-gold p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 text-astrea-dark-blue">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-4 font-serif text-white">{service.title}</h4>
                <p className="text-white leading-relaxed font-medium">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-astrea-blue to-astrea-dark-blue rounded-3xl p-12 text-center text-white animate-scale-in shadow-xl">
          <h3 className="text-3xl font-bold mb-4 font-serif text-white">
            Precisa de nossos serviços?
          </h3>
          <p className="text-xl mb-8 text-white font-medium">
            Entre em contato conosco e descubra como podemos ajudar sua empresa a crescer com segurança.
          </p>
          <Button 
            onClick={scrollToContact}
            size="lg"
            className="bg-astrea-gold hover:bg-astrea-gold/90 text-astrea-dark-blue font-bold px-8 py-4 text-lg shadow-lg"
          >
            Solicitar Orçamento
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
