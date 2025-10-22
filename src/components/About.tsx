import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      number: "5+",
      label: "Years Experience"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "1,000+",
      label: "Happy Customers"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      number: "24/7",
      label: "Customer Support"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      number: "100%",
      label: "Satisfaction Rate"
    }
  ];

  const values = [
    {
      title: "Quality First",
      description: "We use only premium products and proven techniques to ensure exceptional results every time."
    },
    {
      title: "Attention to Detail",
      description: "Every inch of your vehicle receives meticulous care from our trained professionals."
    },
    {
      title: "Customer Satisfaction",
      description: "Your happiness is our priority. We're not satisfied until you're completely thrilled with the results."
    },
    {
      title: "Eco-Friendly",
      description: "We're committed to using environmentally responsible products and water-saving techniques."
    }
  ];

  return (
    <section id="about" className="py-20" style={{
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #000000 100%)'
    }}>
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About RG Auto Detailing
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Your trusted mobile auto detailing service in Houston and Katy, Texas. Founded on a passion for automotive excellence, we bring professional car care directly to your location.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Story Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Our Story
            </h3>
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p>
                What started as a passion project in 2020 has grown into a trusted
                name in mobile automotive detailing across Houston, Katy, and surrounding Texas communities. Founded with a vision for convenience, our company was built on
                the simple belief that every vehicle deserves to look its absolute best.
              </p>
              <p>
                Over the past 5 years, we've perfected our craft, invested in the latest technology,
                and built a team of passionate professionals who share our commitment to excellence.
                Serving the greater Houston area, we've detailed over 500 vehicles and earned 1,000+ satisfied customers. We treat every vehicle with the same
                level of care and attention, whether it's a daily driver or a luxury vehicle.
              </p>
              <p>
                Today, RG Auto Detailing stands as a testament to what happens when passion meets
                expertise. We're not just cleaning cars – we're preserving investments, restoring
                pride, and creating lasting relationships with our Houston and Katy customers.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <div
              className="w-full h-96 bg-cover bg-center bg-no-repeat rounded-lg"
              style={{
                backgroundImage: 'url(https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3gMsU01PTA4nvarVOk2dBDewmu3o6XtfHZcsl)',
                filter: 'brightness(0.9) contrast(1.1)'
              }}
            />
            <div className="absolute inset-0 bg-black/20 rounded-lg" />
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-white mb-4 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            What Sets Us Apart
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="gradient-card-hover p-8">
                <h4 className="text-xl font-bold text-white mb-4">
                  {value.title}
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-gray-300 mb-8 text-lg">
            Experience the RG Auto Detailing difference for yourself
          </p>
          <a
            href="https://rgautodetailingtx.setmore.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 text-base font-medium transition-all duration-300 text-white"
            style={{
              background: 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)',
              boxShadow: '0 8px 25px rgba(192, 192, 192, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #e8e8e8 0%, #2563eb 50%, #a8a8a8 100%)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 35px rgba(192, 192, 192, 0.4), 0 0 20px rgba(30, 64, 175, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #c0c0c0 0%, #1e40af 50%, #808080 100%)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(192, 192, 192, 0.3)';
            }}
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;