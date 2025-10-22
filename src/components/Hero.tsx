import React, { useEffect, useState } from 'react';
import { Star, Phone, Calendar, Award, CheckCircle, ArrowRight } from 'lucide-react';

interface StatisticProps {
  number: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

const Statistic: React.FC<StatisticProps> = ({ number, label, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = number / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
          setCount(number);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, number]);

  return (
    <div className="text-center">
      <div className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-1 ${
        isVisible ? 'animate-count-up' : 'opacity-0'
      }`} style={{
        background: 'linear-gradient(135deg, #ffffff 0%, #c0c0c0 50%, #1e40af 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
};

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(true);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const features = [
    { icon: <CheckCircle className="w-5 h-5" />, text: "Mobile Service - We Come to You" },
    { icon: <CheckCircle className="w-5 h-5" />, text: "Eco-Friendly Products" },
    { icon: <CheckCircle className="w-5 h-5" />, text: "Satisfaction Guaranteed" }
  ];

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at top, #1a1a2e 0%, #000000 50%, #0a0a0a 100%)'
      }}>
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(30, 64, 175, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(192, 192, 192, 0.1) 0%, transparent 50%)',
        }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
          {/* Hero Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen py-20">

            {/* Left Column - Text Content */}
            <div className="pt-16 lg:pt-0">
              {/* Badge */}
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border transition-all duration-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`} style={{
                background: 'rgba(30, 64, 175, 0.1)',
                borderColor: 'rgba(192, 192, 192, 0.2)'
              }}>
                <Award className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-gray-300">Serving Houston & Katy, TX</span>
              </div>

              {/* Main Headline */}
              <div className={`mb-6 transition-all duration-1000 delay-200 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-4">
                  <span className="text-white">Premium</span><br />
                  <span style={{
                    background: 'linear-gradient(135deg, #e8e8e8 0%, #c0c0c0 30%, #1e40af 70%, #808080 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>Auto Detailing</span><br />
                  <span className="text-white">at Your Door</span>
                </h1>
              </div>

              {/* Description */}
              <div className={`mb-8 transition-all duration-1000 delay-400 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}>
                <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-xl">
                  Transform your vehicle with professional mobile detailing services in Houston and Katy, Texas. From basic washes to complete restoration, we bring showroom quality to your location.
                </p>
              </div>

              {/* Features List */}
              <div className={`mb-10 space-y-3 transition-all duration-1000 delay-600 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}>
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="text-blue-400">{feature.icon}</div>
                    <span className="text-base md:text-lg">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className={`flex flex-col sm:flex-row gap-4 mb-8 transition-all duration-1000 delay-800 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}>
                <a
                  href="https://rgautodetailingtx.setmore.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-4 text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-white rounded-lg"
                  style={{
                    background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                    boxShadow: '0 10px 30px rgba(30, 64, 175, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(30, 64, 175, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(30, 64, 175, 0.3)';
                  }}
                >
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="tel:+18327382184"
                  className="px-8 py-4 text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-white border-2 rounded-lg"
                  style={{
                    borderColor: 'rgba(192, 192, 192, 0.3)',
                    background: 'rgba(255, 255, 255, 0.05)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.borderColor = 'rgba(192, 192, 192, 0.5)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.borderColor = 'rgba(192, 192, 192, 0.3)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Phone className="w-5 h-5" />
                  +1 832-738-2184
                </a>
              </div>

              {/* Rating */}
              <div className={`flex items-center gap-4 transition-all duration-1000 delay-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-gray-300 text-sm">
                  <span className="font-bold text-white">4.9/5</span> from 1,000+ customers
                </div>
              </div>
            </div>

            {/* Right Column - Image & Stats Card */}
            <div className="relative">
              <div className={`transition-all duration-1000 delay-400 ${
                isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
              }`}>
                {/* Main Image */}
                <div className="relative rounded-2xl overflow-hidden" style={{
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)'
                }}>
                  <div
                    className="w-full h-[500px] lg:h-[600px] bg-cover bg-center"
                    style={{
                      backgroundImage: 'url(https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3s7jJMUxKm27liFfVwjke4ESc3zd5qNHo1RMn)',
                      filter: 'brightness(0.9) contrast(1.1)'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Floating Stats Card */}
                <div className="absolute -bottom-8 -left-8 right-8 p-6 rounded-2xl backdrop-blur-xl border" style={{
                  background: 'rgba(10, 10, 10, 0.9)',
                  borderColor: 'rgba(192, 192, 192, 0.2)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
                }}>
                  <div className="grid grid-cols-3 gap-4">
                    <Statistic
                      number={10000}
                      suffix="+"
                      label="Cars Detailed"
                    />
                    <Statistic
                      number={15000}
                      suffix="+"
                      label="Happy Clients"
                    />
                    <Statistic
                      number={98}
                      suffix="%"
                      label="Satisfaction"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
};

export default Hero;
