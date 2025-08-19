import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, Star, Plus, ArrowRight } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Mock data for now - will be replaced with API call
  const mockServices = [
    {
      id: "1",
      name: "Classic Manicure",
      description: "Professional nail shaping, cuticle care, and polish application. Perfect for maintaining healthy, beautiful nails.",
      category: "manicure",
      price: 35,
      duration_minutes: 45,
      extras: [
        { id: "1", name: "French Tips", description: "Elegant French manicure finish", price: 10, duration_minutes: 15 },
        { id: "2", name: "Gel Polish", description: "Long-lasting gel polish application", price: 15, duration_minutes: 20 },
      ],
      is_active: true,
    },
    {
      id: "2",
      name: "Luxury Spa Pedicure",
      description: "Relaxing foot soak, exfoliation, massage, and nail care in our luxury spa chairs.",
      category: "pedicure",
      price: 55,
      duration_minutes: 60,
      extras: [
        { id: "3", name: "Paraffin Treatment", description: "Moisturizing paraffin wax treatment", price: 20, duration_minutes: 25 },
        { id: "4", name: "Hot Stone Massage", description: "Relaxing hot stone foot massage", price: 25, duration_minutes: 30 },
      ],
      is_active: true,
    },
    {
      id: "3",
      name: "Gel Manicure",
      description: "Long-lasting gel polish manicure that stays chip-free for up to 3 weeks.",
      category: "manicure",
      price: 45,
      duration_minutes: 60,
      extras: [
        { id: "5", name: "Nail Art", description: "Custom nail art design", price: 20, duration_minutes: 30 },
        { id: "6", name: "Strengthening Treatment", description: "Nail strengthening base coat", price: 12, duration_minutes: 10 },
      ],
      is_active: true,
    },
    {
      id: "4",
      name: "Express Pedicure",
      description: "Quick nail care and polish for busy schedules. Perfect for touch-ups.",
      category: "pedicure",
      price: 35,
      duration_minutes: 30,
      extras: [
        { id: "7", name: "Callus Treatment", description: "Professional callus removal", price: 15, duration_minutes: 15 },
      ],
      is_active: true,
    },
    {
      id: "5",
      name: "Nail Art Deluxe",
      description: "Creative and intricate nail art designs using premium materials and techniques.",
      category: "nail_art",
      price: 75,
      duration_minutes: 90,
      extras: [
        { id: "8", name: "3D Elements", description: "3D decorative elements", price: 30, duration_minutes: 20 },
        { id: "9", name: "Swarovski Crystals", description: "Premium crystal decorations", price: 40, duration_minutes: 25 },
      ],
      is_active: true,
    },
    {
      id: "6",
      name: "Spa Treatment Package",
      description: "Complete spa experience with hand and foot treatments, massage, and aromatherapy.",
      category: "spa_treatment",
      price: 120,
      duration_minutes: 120,
      extras: [
        { id: "10", name: "Aromatherapy Upgrade", description: "Premium essential oils", price: 25, duration_minutes: 15 },
      ],
      is_active: true,
    },
  ];

  const categories = [
    { value: "all", label: "All Services" },
    { value: "manicure", label: "Manicure" },
    { value: "pedicure", label: "Pedicure" },
    { value: "nail_art", label: "Nail Art" },
    { value: "spa_treatment", label: "Spa Treatments" },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        // For now, use mock data. Later we'll implement the API call:
        // const response = await axios.get(`${API}/services`);
        // setServices(response.data);
        setServices(mockServices);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching services:", error);
        setServices(mockServices); // Fallback to mock data
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const filteredServices = selectedCategory === "all" 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  const getCategoryImage = (category) => {
    const images = {
      manicure: "https://images.unsplash.com/photo-1604654894610-df63bc536371?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxtYW5pY3VyZXxlbnwwfHx8fDE3NTU1ODAwMzh8MA&ixlib=rb-4.1.0&q=85",
      pedicure: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxtYW5pY3VyZXxlbnwwfHx8fDE3NTU1ODAwMzh8MA&ixlib=rb-4.1.0&q=85",
      nail_art: "https://images.unsplash.com/photo-1641814250010-9887d86eedfd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxtYW5pY3VyZXxlbnwwfHx8fDE3NTU1ODAwMzh8MA&ixlib=rb-4.1.0&q=85",
      spa_treatment: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBzYWxvbnxlbnwwfHx8fDE3NTU1ODAwNDN8MA&ixlib=rb-4.1.0&q=85",
    };
    return images[category] || images.manicure;
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rose-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="heading-primary mb-6">Our Services</h1>
            <p className="text-primary max-w-3xl mx-auto text-lg">
              Indulge in our comprehensive range of nail care and spa services. Each treatment is designed to pamper, relax, and beautify.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.value
                    ? "bg-rose-500 text-white shadow-lg transform scale-105"
                    : "bg-white text-gray-700 hover:bg-rose-100 hover:text-rose-600 shadow-md"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredServices.map((service) => (
              <div key={service.id} className="card group">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Service Image */}
                  <div className="md:w-1/3">
                    <div className="relative overflow-hidden rounded-xl h-48 md:h-full">
                      <img
                        src={getCategoryImage(service.category)}
                        alt={service.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-2 rounded-full">
                        <span className="font-bold text-rose-600">${service.price}</span>
                      </div>
                    </div>
                  </div>

                  {/* Service Details */}
                  <div className="md:w-2/3">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="heading-tertiary">{service.name}</h3>
                      <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-sm font-medium capitalize">
                        {service.category.replace('_', ' ')}
                      </span>
                    </div>

                    <p className="text-primary mb-4">{service.description}</p>

                    <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock size={16} className="mr-1" />
                        <span>{service.duration_minutes} min</span>
                      </div>
                      <div className="flex items-center">
                        <Star size={16} className="mr-1 text-yellow-400 fill-current" />
                        <span>4.9</span>
                      </div>
                    </div>

                    {/* Service Extras */}
                    {service.extras && service.extras.length > 0 && (
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <Plus size={16} className="mr-1" />
                          Available Extras
                        </h4>
                        <div className="space-y-2">
                          {service.extras.map((extra) => (
                            <div key={extra.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div>
                                <span className="font-medium text-gray-800">{extra.name}</span>
                                <p className="text-sm text-gray-600">{extra.description}</p>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold text-rose-600">+${extra.price}</div>
                                <div className="text-xs text-gray-500">+{extra.duration_minutes}min</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link
                        to={`/booking?service=${service.id}`}
                        className="btn btn-primary flex-1 group"
                      >
                        Book This Service
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                      </Link>
                      <button className="btn btn-secondary flex-1">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-400 to-pink-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Not Sure Which Service to Choose?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our expert technicians can help you select the perfect treatment for your needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/technicians"
              className="btn bg-white text-rose-500 hover:bg-gray-100"
            >
              Meet Our Team
            </Link>
            <Link
              to="/booking"
              className="btn bg-white/10 border-white/30 text-white hover:bg-white hover:text-rose-500"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;