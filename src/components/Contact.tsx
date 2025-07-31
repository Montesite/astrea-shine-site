
import React from 'react';
import { Phone, Mail, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Telefone",
      info: "(16) 98803-8137",
      action: () => window.open("tel:+5516988038137", "_self"),
      bgColor: "bg-green-50 hover:bg-green-100",
      iconColor: "text-green-600",
      buttonColor: "bg-green-600 hover:bg-green-700"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "WhatsApp",
      info: "Chat direto conosco",
      action: () => window.open("https://wa.me/5516988038137?text=Olá! Gostaria de saber mais sobre os serviços da ASTREA CONTABILIDADE.", "_blank"),
      bgColor: "bg-emerald-50 hover:bg-emerald-100",
      iconColor: "text-emerald-600",
      buttonColor: "bg-emerald-600 hover:bg-emerald-700"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "E-mail",
      info: "astreacontabilidade@gmail.com",
      action: () => window.open("mailto:astreacontabilidade@gmail.com?subject=Contato - ASTREA CONTABILIDADE", "_self"),
      bgColor: "bg-blue-50 hover:bg-blue-100",
      iconColor: "text-blue-600",
      buttonColor: "bg-blue-600 hover:bg-blue-700"
    },
    {
      icon: <Instagram className="w-6 h-6" />,
      title: "Instagram",
      info: "@astreacontabilidade",
      action: () => window.open("https://www.instagram.com/astreacontabilidade/", "_blank"),
      bgColor: "bg-pink-50 hover:bg-pink-100",
      iconColor: "text-pink-600",
      buttonColor: "bg-pink-600 hover:bg-pink-700"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-astrea-blue mb-6 font-serif">
            Entre em Contato
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Estamos prontos para atender você! Escolha o canal de comunicação que preferir 
            e vamos conversar sobre como podemos ajudar seu negócio.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <div key={index} className={`${method.bgColor} rounded-2xl p-8 text-center transition-all duration-300 hover:transform hover:scale-105 animate-slide-up`}>
              <div className={`${method.iconColor} bg-white p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-lg`}>
                {method.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 font-serif">{method.title}</h3>
              <p className="text-gray-600 mb-6">{method.info}</p>
              <Button 
                onClick={method.action}
                className={`${method.buttonColor} text-white font-semibold px-6 py-3`}
              >
                Contatar
              </Button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Info */}
          <div className="animate-fade-in">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-astrea-blue mb-6 font-serif">
                Por que falar conosco?
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-astrea-gold rounded-full mt-3"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-astrea-blue mb-2">Atendimento Especializado</h4>
                    <p className="text-gray-600">Nossa equipe está pronta para entender suas necessidades e oferecer soluções personalizadas.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-astrea-gold rounded-full mt-3"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-astrea-blue mb-2">Resposta Rápida</h4>
                    <p className="text-gray-600">Comprometemo-nos a responder seu contato em até 24 horas úteis.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-astrea-gold rounded-full mt-3"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-astrea-blue mb-2">Consultoria Gratuita</h4>
                    <p className="text-gray-600">Oferecemos uma primeira consulta sem custos para entender como podemos ajudar.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-astrea-gold rounded-full mt-3"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-astrea-blue mb-2">Orçamento Personalizado</h4>
                    <p className="text-gray-600">Elaboramos propostas adequadas ao porte e necessidades do seu negócio.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - CTA */}
          <div className="animate-slide-up">
            <div className="bg-gradient-to-br from-astrea-blue to-astrea-dark-blue rounded-2xl p-8 text-white text-center">
              <h3 className="text-3xl font-bold mb-4 font-serif">
                Pronto para começar?
              </h3>
              <p className="text-xl mb-8 text-white/90">
                Transforme a gestão contábil do seu negócio com a expertise da ASTREA.
              </p>
              
              <div className="space-y-4">
                <Button 
                  onClick={() => window.open("https://wa.me/5516988038137?text=Olá! Quero conhecer os serviços da ASTREA CONTABILIDADE e solicitar um orçamento.", "_blank")}
                  size="lg"
                  className="bg-astrea-gold hover:bg-astrea-gold/90 text-astrea-dark-blue font-semibold px-8 py-4 text-lg w-full mb-4"
                >
                  <MessageCircle className="w-6 h-6 mr-2" />
                  Falar no WhatsApp
                </Button>
                
                <Button 
                  onClick={() => window.open("tel:+5516988038137", "_self")}
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-astrea-blue px-8 py-4 text-lg w-full"
                >
                  <Phone className="w-6 h-6 mr-2" />
                  Ligar Agora
                </Button>
              </div>

              <div className="mt-8 pt-8 border-t border-white/20">
                <div className="flex items-center justify-center space-x-2 text-white/80">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">R. Afonso Taranto, 44, Sala 10 - Ribeirão Preto/SP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
