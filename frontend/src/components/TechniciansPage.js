import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Star, Clock, Award, Heart, ArrowRight } from "lucide-react";

const TechniciansPage = () => {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data for now - will be replaced with API call
  const mockTechnicians = [
    {
      id: "1",
      name: "Emma Rodriguez",
      email: "emma@glowspa.com",
      phone: "(555) 123-4567",
      bio: "With over 8 years of experience in nail artistry, Emma specializes in intricate designs and luxury treatments. She's passionate about creating unique nail art that reflects each client's personality.",
      profile_image: "https://images.unsplash.com/photo-1594824475591-b8b3cd1ad628?w=400&h=400&fit=crop&crop=face",
      skills: ["Nail Art", "Gel Manicures", "French Manicures", "Acrylic Extensions"],
      rating: 4.9,
      services: ["1", "3", "5"], // Service IDs
      working_hours: {
        "monday": { start: "09:00", end: "17:00" },
        "tuesday": { start: "09:00", end: "17:00" },
        "wednesday": { start: "09:00", end: "17:00" },
        "thursday": { start: "09:00", end: "17:00" },
        "friday": { start: "09:00", end: "17:00" },
        "saturday": { start: "10:00", end: "16:00" },
      },
      is_active: true,
    },
    {
      id: "2",
      name: "Sophia Chen",
      email: "sophia@glowspa.com",
      phone: "(555) 123-4568",
      bio: "Sophia is our spa treatment specialist with a background in therapeutic massage and wellness. She creates the most relaxing pedicure experiences and is known for her gentle, caring approach.",
      profile_image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
      skills: ["Spa Pedicures", "Massage Therapy", "Paraffin Treatments", "Reflexology"],
      rating: 5.0,
      services: ["2", "4", "6"], // Service IDs
      working_hours: {
        "monday": { start: "10:00", end: "18:00" },
        "tuesday": { start: "10:00", end: "18:00" },
        "wednesday": { start: "10:00", end: "18:00" },
        "thursday": { start: "10:00", end: "18:00" },
        "friday": { start: "10:00", end: "18:00" },
        "sunday": { start: "10:00", end: "16:00" },
      },
      is_active: true,
    },
    {
      id: "3",
      name: "Isabella Martinez",
      email: "isabella@glowspa.com",
      phone: "(555) 123-4569",
      bio: "Isabella is a master of classic techniques with a modern twist. She excels in both traditional manicures and the latest gel technologies, ensuring every client leaves with perfect nails.",
      profile_image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
      skills: ["Classic Manicures", "Gel Polish", "Nail Repair", "Cuticle Care"],
      rating: 4.8,
      services: ["1", "2", "3"], // Service IDs
      working_hours: {
        "tuesday": { start: "09:00", end: "17:00" },
        "wednesday": { start: "09:00", end: "17:00" },
        "thursday": { start: "09:00", end: "17:00" },
        "friday": { start: "09:00", end: "17:00" },
        "saturday": { start: "09:00", end: "17:00" },
        "sunday": { start: "10:00", end: "15:00" },
      },
      is_active: true,
    },
    {
      id: "4",
      name: "Ava Thompson",
      email: "ava@glowspa.com",
      phone: "(555) 123-4570",
      bio: "Our newest team member brings fresh perspectives and the latest trends in nail fashion. Ava specializes in creative nail art and loves experimenting with new techniques and colors.",
      profile_image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop&crop=face",
      skills: ["Creative Nail Art", "Color Matching", "Trend Techniques", "Quick Services"],
      rating: 4.7,
      services: ["1", "4", "5"], // Service IDs
      working_hours: {
        "monday": { start: "11:00", end: "19:00" },
        "tuesday": { start: "11:00", end: "19:00" },
        "wednesday": { start: "11:00", end: "19:00" },
        "friday": { start: "11:00", end: "19:00" },
        "saturday": { start: "09:00", end: "17:00" },
      },
      is_active: true,
    },
  ];

  useEffect(() => {
    const fetchTechnicians = async () => {
      try {
        // For now, use mock data. Later we'll implement the API call:
        // const response = await axios.get(`${API}/technicians`);
        // setTechnicians(response.data);
        setTechnicians(mockTechnicians);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching technicians:", error);
        setTechnicians(mockTechnicians); // Fallback to mock data
        setLoading(false);
      }
    };

    fetchTechnicians();
  }, []);

  const getWorkingDays = (workingHours) => {
    const days = Object.keys(workingHours);
    if (days.length === 0) return "Schedule varies";
    if (days.length === 7) return "7 days a week";
    if (days.length >= 5) return `${days.length} days a week`;
    return days.map(day => day.charAt(0).toUpperCase() + day.slice(1)).join(", ");
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rose-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading our team...</p>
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
            <h1 className="heading-primary mb-6">Meet Our Expert Team</h1>
            <p className="text-primary max-w-3xl mx-auto text-lg">
              Our talented technicians are passionate professionals dedicated to providing you with exceptional service and beautiful results. Each brings unique skills and expertise to ensure your perfect experience.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {technicians.map((technician) => (
              <div key={technician.id} className="card group">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Profile Image */}
                  <div className="md:w-1/3">
                    <div className="relative">
                      <img
                        src={technician.profile_image}
                        alt={technician.name}
                        className="w-full aspect-square object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute -bottom-3 -right-3 bg-white rounded-full p-3 shadow-lg">
                        <div className="flex items-center space-x-1">
                          <Star className="text-yellow-400 fill-current" size={16} />
                          <span className="font-semibold text-gray-800">{technician.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Technician Details */}
                  <div className="md:w-2/3">
                    <div className="mb-4">
                      <h3 className="heading-tertiary mb-2">{technician.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center">
                          <Award size={16} className="mr-1 text-rose-400" />
                          <span>Expert Technician</span>
                        </div>
                        <div className="flex items-center">
                          <Heart size={16} className="mr-1 text-rose-400" />
                          <span>500+ Happy Clients</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-primary mb-4 leading-relaxed">{technician.bio}</p>

                    {/* Skills */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Specialties</h4>
                      <div className="flex flex-wrap gap-2">
                        {technician.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Working Schedule */}
                    <div className="mb-6">
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock size={16} className="mr-2 text-rose-400" />
                        <span>Available {getWorkingDays(technician.working_hours)}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link
                        to={`/booking?technician=${technician.id}`}
                        className="btn btn-primary flex-1 group"
                      >
                        Book with {technician.name.split(' ')[0]}
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                      </Link>
                      <button className="btn btn-secondary flex-1">
                        View Schedule
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">Why Choose Our Team?</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">8+</div>
              <div className="text-gray-600">Years Average Experience</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">4.9</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">2000+</div>
              <div className="text-gray-600">Satisfied Clients</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">7</div>
              <div className="text-gray-600">Days a Week</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-400 to-pink-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Experience Expert Care?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Choose your preferred technician and book your appointment today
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

export default TechniciansPage;