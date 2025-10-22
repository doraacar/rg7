import React from 'react';
import { Check, Star, Crown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Pricing: React.FC = () => {
  const headerAnimation = useScrollAnimation();
  const cardsAnimation = useScrollAnimation();
  const additionalAnimation = useScrollAnimation();
  const guaranteeAnimation = useScrollAnimation();
  const ctaAnimation = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const packages = [
    {
      name: "Basic Car Wash",
      price: "$99",
      duration: "1 hour 30 minutes",
      icon: <Check className="w-6 h-6" />,
      popular: false,
      description: "Essential cleaning for your vehicle's interior and exterior",
      features: [
        "Basic floor and trunk vacuuming",
        "Vacuuming vinyl or plastic floor mats",
        "Vacuuming cloth seats (without stain removal)",
        "Leather seat cleaning",
        "Dashboard and interior plastic cleaning",
        "Door panel cleaning and conditioning",
        "Interior and exterior glass cleaning",
        "Exterior hand wash with foam gun",
        "Tire cleaning and conditioning",
        "Interior air freshener"
      ],
      buttonText: "Choose Basic"
    },
    {
      name: "Basic Wash Package +",
      price: "$199",
      duration: "2–3 hours",
      icon: <Star className="w-6 h-6" />,
      popular: true,
      description: "Enhanced detailing with deeper cleaning and restoration",
      features: [
        "Fender trim cleaning and finishing",
        "Hand wash of wheels and tires",
        "Plastic trim restoration",
        "Engine wash (optional)",
        "Gas cap cleaning",
        "Door sill cleaning",
        "Vacuuming and shampooing of carpets and floor mats",
        "Detailed cleaning of all interior plastics"
      ],
      buttonText: "Choose Premium"
    },
    {
      name: "Complete Detailing Package",
      price: "$269",
      duration: "4–5 hours",
      icon: <Crown className="w-6 h-6" />,
      popular: false,
      description: "Comprehensive full-service detailing for a showroom finish",
      features: [
        "Includes everything from Basic Car Wash and Basic Wash Package +",
        "Full interior and exterior wash",
        "Complete wheel and tire detailing with shine",
        "Deep carpet, seat, and mat shampooing",
        "Full plastic restoration (interior and exterior)",
        "Polishing of paint surfaces for a glossy finish",
        "Headlight polishing for improved clarity and visibility",
        "3-month protective wax application for long-lasting shine and protection",
        "Engine bay cleaning and finishing",
        "Premium interior air freshener"
      ],
      buttonText: "Choose Deluxe"
    }
  ];

  const additionalServices = [
    { service: "Paint Correction (Full)", price: "$200-400" },
    { service: "Headlight Restoration", price: "$50" },
    { service: "Engine Bay Cleaning", price: "$40" },
    { service: "Pet Hair Removal", price: "$30" },
    { service: "Odor Elimination", price: "$45" }
  ];

  return (
    <section id="pricing" className="py-20 gradient-pricing">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div 
          ref={headerAnimation.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Auto Detailing Packages & Pricing
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Choose the perfect mobile detailing package for your vehicle in Houston and Katy. All packages include
            our satisfaction guarantee, premium products, and convenient mobile service at your location.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsAnimation.ref}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative gradient-card-hover border-2 p-8 transition-all duration-700 hover:border-white/40 ${
                pkg.popular ? 'border-white/30 mt-6' : 'border-gray-800'
              } ${
                cardsAnimation.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                overflow: 'visible'
              }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white whitespace-nowrap" style={{
                    background: 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)',
                    boxShadow: '0 4px 15px rgba(192, 192, 192, 0.5), 0 0 15px rgba(30, 64, 175, 0.3)',
                    borderRadius: '4px'
                  }}>
                    Most Popular
                  </div>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-8">
                <div className="text-white mb-4 flex justify-center">
                  {pkg.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <div className="text-4xl font-bold text-white mb-2">
                  {pkg.price}
                </div>
                <div className="text-gray-400 text-sm mb-4">
                  Estimated time: {pkg.duration}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-gray-300 text-sm flex items-start">
                    <Check className="w-4 h-4 text-white mr-3 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="https://rgautodetailingtx.setmore.com"
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-full py-4 text-base font-medium transition-all duration-300 text-white cursor-pointer hover:scale-[1.02] active:scale-[0.98] block text-center"
                style={{
                  background: pkg.popular
                    ? 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)'
                    : 'linear-gradient(135deg, rgba(192, 192, 192, 0.15) 0%, rgba(30, 64, 175, 0.2) 50%, rgba(128, 128, 128, 0.15) 100%)',
                  border: pkg.popular ? 'none' : '2px solid #c0c0c0',
                  boxShadow: pkg.popular ? '0 8px 25px rgba(192, 192, 192, 0.3)' : '0 4px 15px rgba(192, 192, 192, 0.2)',
                  borderRadius: '4px',
                  zIndex: 10,
                  pointerEvents: 'auto'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #e8e8e8 0%, #2563eb 50%, #a8a8a8 100%)';
                  e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 12px 35px rgba(192, 192, 192, 0.4), 0 0 20px rgba(30, 64, 175, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = pkg.popular
                    ? 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)'
                    : 'linear-gradient(135deg, rgba(192, 192, 192, 0.15) 0%, rgba(30, 64, 175, 0.2) 50%, rgba(128, 128, 128, 0.15) 100%)';
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = pkg.popular ? '0 8px 25px rgba(192, 192, 192, 0.3)' : '0 4px 15px rgba(192, 192, 192, 0.2)';
                }}
              >
                {pkg.buttonText}
              </a>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div 
          ref={additionalAnimation.ref}
          className={`gradient-card-hover border border-gray-800 p-8 transition-all duration-1000 ${
            additionalAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Additional Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-3 border-b border-gray-800 last:border-b-0">
                <span className="text-gray-300">{item.service}</span>
                <span className="text-white font-semibold">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Section */}
        <div 
          ref={guaranteeAnimation.ref}
          className={`text-center mt-16 gradient-card-hover p-8 transition-all duration-1000 ${
            guaranteeAnimation.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h3 className="text-xl font-bold text-white mb-4">
            100% Satisfaction Guarantee
          </h3>
          <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
            We stand behind our work. If you're not completely satisfied with our service, 
            we'll make it right or provide a full refund. Your happiness is our commitment.
          </p>
        </div>

        {/* CTA Section */}
        <div 
          ref={ctaAnimation.ref}
          className={`text-center mt-16 transition-all duration-1000 ${
            ctaAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gray-300 mb-8 text-lg">
            Ready to book your service?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://rgautodetailingtx.setmore.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative px-8 py-4 text-base font-medium transition-all duration-300 text-white cursor-pointer hover:scale-[1.02] active:scale-[0.98] text-center"
              style={{
                background: 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)',
                boxShadow: '0 8px 25px rgba(192, 192, 192, 0.3)',
                borderRadius: '4px',
                zIndex: 10,
                pointerEvents: 'auto'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #e8e8e8 0%, #2563eb 50%, #a8a8a8 100%)';
                e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(192, 192, 192, 0.4), 0 0 20px rgba(30, 64, 175, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(192, 192, 192, 0.3)';
              }}
            >
              Book Online
            </a>
            <a href="tel:+18327382184" className="px-8 py-4 text-base font-medium transition-all duration-300 text-center border-2 text-white cursor-pointer hover:scale-[1.02] active:scale-[0.98]" style={{
              borderColor: '#c0c0c0',
              background: 'rgba(192, 192, 192, 0.1)',
              borderRadius: '4px'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #d0d0d0 0%, #808080 100%)';
              e.currentTarget.style.borderColor = '#e8e8e8';
              e.currentTarget.style.color = '#000000';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(192, 192, 192, 0.4)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(192, 192, 192, 0.1)';
              e.currentTarget.style.borderColor = '#c0c0c0';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              Call +1 832-738-2184
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;