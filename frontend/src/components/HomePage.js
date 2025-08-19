import React from "react";
import { Link } from "react-router-dom";
import { Star, Award, Users, Clock, ArrowRight, Sparkles } from "lucide-react";

const HomePage = () => {
  const services = [
    {
      id: 1,
      name: "Classic Manicure",
      description: "Professional nail care with shape, buff, and polish",
      price: 35,
      duration: 45,
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxtYW5pY3VyZXxlbnwwfHx8fDE3NTU1ODAwMzh8MA&ixlib=rb-4.1.0&q=85",
    },
    {
      id: 2,
      name: "Spa Pedicure",
      description: "Relaxing foot treatment with massage and nail care",
      price: 55,
      duration: 60,
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxtYW5pY3VyZXxlbnwwfHx8fDE3NTU1ODAwMzh8MA&ixlib=rb-4.1.0&q=85",
    },
    {
      id: 3,
      name: "Nail Art Design",
      description: "Creative nail designs and artistic decorations",
      price: 65,
      duration: 90,
      image: "https://images.unsplash.com/photo-1641814250010-9887d86eedfd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxtYW5pY3VyZXxlbnwwfHx8fDE3NTU1ODAwMzh8MA&ixlib=rb-4.1.0&q=85",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      comment: "Amazing service! My nails have never looked better. The attention to detail is incredible.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b9aae3fe?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Emily Chen",
      rating: 5,
      comment: "The spa pedicure was so relaxing. I felt pampered and the results were perfect.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      rating: 5,
      comment: "Professional staff, clean environment, and beautiful nail art. Highly recommended!",
      image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face",
    },
  ];

  const stats = [
    { icon: Users, label: "Happy Clients", value: "2000+" },
    { icon: Award, label: "Years Experience", value: "8+" },
    { icon: Star, label: "Average Rating", value: "4.9" },
    { icon: Clock, label: "Services Daily", value: "50+" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1595871151608-bc7abd1caca3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHxzcGElMjBzYWxvbnxlbnwwfHx8fDE3NTU1ODAwNDN8MA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 mb-6">
              <Sparkles className="text-rose-400" size={24} />
              <span className="text-rose-400 font-medium text-lg">Premium Beauty Services</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Beautiful Nails,
              <span className="text-rose-400"> Beautiful You</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Experience luxury manicure and pedicure services in our elegant spa. 
              Professional technicians, premium products, and a relaxing atmosphere.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/booking"
                className="btn btn-primary group"
              >
                Book Appointment
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                to="/services"
                className="btn btn-secondary bg-white/10 border-white/30 text-white hover:bg-white hover:text-gray-900"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-white" size={24} />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-secondary mb-4">Featured Services</h2>
            <p className="text-primary max-w-2xl mx-auto">
              Discover our most popular treatments designed to pamper and beautify your hands and feet
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="card group">
                <div className="relative overflow-hidden rounded-xl mb-6">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                    <span className="font-semibold text-rose-600">${service.price}</span>
                  </div>
                </div>
                <h3 className="heading-tertiary mb-3">{service.name}</h3>
                <p className="text-primary mb-4">{service.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                  <span className="flex items-center">
                    <Clock size={16} className="mr-1" />
                    {service.duration} min
                  </span>
                  <span className="font-semibold text-rose-600">${service.price}</span>
                </div>
                <Link
                  to="/booking"
                  className="btn btn-primary w-full"
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-secondary mb-4">What Our Clients Say</h2>
            <p className="text-primary max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="card text-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                />
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={16} />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
                <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-400 to-pink-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready for Beautiful Nails?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Book your appointment today and experience the luxury of professional nail care
          </p>
          <Link
            to="/booking"
            className="btn bg-white text-rose-500 hover:bg-gray-100 inline-flex items-center"
          >
            Book Your Appointment
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;