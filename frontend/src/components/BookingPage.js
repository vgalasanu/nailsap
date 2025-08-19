import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Calendar, Clock, User, CreditCard, CheckCircle, ArrowLeft, ArrowRight, Plus, Minus } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Calendar as CalendarComponent } from "./ui/calendar";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedTechnician, setSelectedTechnician] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    notification_preference: "email",
  });
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("online");
  const [loading, setLoading] = useState(false);

  // Mock data - will be replaced with API calls
  const services = [
    {
      id: "1",
      name: "Classic Manicure",
      price: 35,
      duration_minutes: 45,
      extras: [
        { id: "1", name: "French Tips", price: 10, duration_minutes: 15 },
        { id: "2", name: "Gel Polish", price: 15, duration_minutes: 20 },
      ],
    },
    {
      id: "2",
      name: "Luxury Spa Pedicure",
      price: 55,
      duration_minutes: 60,
      extras: [
        { id: "3", name: "Paraffin Treatment", price: 20, duration_minutes: 25 },
        { id: "4", name: "Hot Stone Massage", price: 25, duration_minutes: 30 },
      ],
    },
    {
      id: "3",
      name: "Gel Manicure",
      price: 45,
      duration_minutes: 60,
      extras: [
        { id: "5", name: "Nail Art", price: 20, duration_minutes: 30 },
        { id: "6", name: "Strengthening Treatment", price: 12, duration_minutes: 10 },
      ],
    },
  ];

  const technicians = [
    {
      id: "1",
      name: "Emma Rodriguez",
      profile_image: "https://images.unsplash.com/photo-1594824475591-b8b3cd1ad628?w=200&h=200&fit=crop&crop=face",
      rating: 4.9,
      specialties: ["Nail Art", "Gel Manicures"],
    },
    {
      id: "2",
      name: "Sophia Chen",
      profile_image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
      rating: 5.0,
      specialties: ["Spa Pedicures", "Massage Therapy"],
    },
    {
      id: "3",
      name: "Isabella Martinez",
      profile_image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
      rating: 4.8,
      specialties: ["Classic Manicures", "Gel Polish"],
    },
  ];

  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
  ];

  // Parse URL parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceId = params.get('service');
    const technicianId = params.get('technician');

    if (serviceId) {
      const service = services.find(s => s.id === serviceId);
      if (service) setSelectedService(service);
    }

    if (technicianId) {
      const technician = technicians.find(t => t.id === technicianId);
      if (technician) setSelectedTechnician(technician);
    }
  }, [location.search]);

  const handleExtraToggle = (extra) => {
    setSelectedExtras(prev => {
      const exists = prev.find(e => e.id === extra.id);
      if (exists) {
        return prev.filter(e => e.id !== extra.id);
      } else {
        return [...prev, extra];
      }
    });
  };

  const calculateTotal = () => {
    if (!selectedService) return 0;
    const servicePrice = selectedService.price;
    const extrasPrice = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
    return servicePrice + extrasPrice;
  };

  const calculateDuration = () => {
    if (!selectedService) return 0;
    const serviceDuration = selectedService.duration_minutes;
    const extrasDuration = selectedExtras.reduce((sum, extra) => sum + extra.duration_minutes, 0);
    return serviceDuration + extrasDuration;
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Here we would normally make API calls to create customer and appointment
      console.log("Booking data:", {
        service: selectedService,
        technician: selectedTechnician,
        date: selectedDate,
        time: selectedTime,
        customer: customerInfo,
        extras: selectedExtras,
        paymentMethod,
        total: calculateTotal(),
        duration: calculateDuration(),
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setCurrentStep(6); // Success step
    } catch (error) {
      console.error("Booking error:", error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: 1, title: "Select Service", icon: User },
    { number: 2, title: "Choose Technician", icon: User },
    { number: 3, title: "Pick Date & Time", icon: Calendar },
    { number: 4, title: "Personal Details", icon: User },
    { number: 5, title: "Review & Pay", icon: CreditCard },
    { number: 6, title: "Confirmation", icon: CheckCircle },
  ];

  return (
    <div className="pt-20 pb-20">
      <div className="container mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            {steps.slice(0, 5).map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step.number
                    ? "bg-rose-500 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}>
                  {currentStep > step.number ? (
                    <CheckCircle size={20} />
                  ) : (
                    step.number
                  )}
                </div>
                <div className="ml-3 hidden md:block">
                  <div className={`font-medium ${
                    currentStep >= step.number ? "text-rose-600" : "text-gray-600"
                  }`}>
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 2 && (
                  <div className={`hidden md:block w-16 h-1 mx-4 ${
                    currentStep > step.number ? "bg-rose-500" : "bg-gray-200"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          {/* Step 1: Service Selection */}
          {currentStep === 1 && (
            <Card className="p-8">
              <h2 className="heading-secondary mb-8 text-center">Choose Your Service</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className={`card cursor-pointer transition-all ${
                      selectedService?.id === service.id
                        ? "ring-2 ring-rose-500 bg-rose-50"
                        : "hover:shadow-lg"
                    }`}
                  >
                    <h3 className="heading-tertiary mb-3">{service.name}</h3>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-rose-600">${service.price}</span>
                      <span className="text-gray-600 flex items-center">
                        <Clock size={16} className="mr-1" />
                        {service.duration_minutes}min
                      </span>
                    </div>
                    {service.extras && service.extras.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-800">Available Extras:</h4>
                        {service.extras.map((extra) => (
                          <div key={extra.id} className="flex justify-between text-sm text-gray-600">
                            <span>{extra.name}</span>
                            <span>+${extra.price}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {selectedService && (
                <div className="mt-8 text-center">
                  <Button
                    onClick={() => setCurrentStep(2)}
                    className="btn btn-primary"
                  >
                    Continue to Technician Selection
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              )}
            </Card>
          )}

          {/* Step 2: Technician Selection */}
          {currentStep === 2 && (
            <Card className="p-8">
              <div className="flex items-center mb-8">
                <Button
                  onClick={() => setCurrentStep(1)}
                  variant="ghost"
                  className="mr-4"
                >
                  <ArrowLeft size={16} />
                </Button>
                <h2 className="heading-secondary">Choose Your Technician</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {technicians.map((technician) => (
                  <div
                    key={technician.id}
                    onClick={() => setSelectedTechnician(technician)}
                    className={`card cursor-pointer transition-all ${
                      selectedTechnician?.id === technician.id
                        ? "ring-2 ring-rose-500 bg-rose-50"
                        : "hover:shadow-lg"
                    }`}
                  >
                    <div className="text-center">
                      <img
                        src={technician.profile_image}
                        alt={technician.name}
                        className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                      />
                      <h3 className="heading-tertiary mb-2">{technician.name}</h3>
                      <div className="flex items-center justify-center mb-3">
                        <span className="text-yellow-400 mr-1">★</span>
                        <span className="font-semibold">{technician.rating}</span>
                      </div>
                      <div className="space-y-1">
                        {technician.specialties.map((specialty, index) => (
                          <span
                            key={index}
                            className="inline-block bg-rose-100 text-rose-600 px-2 py-1 rounded-full text-xs mr-1"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {selectedTechnician && (
                <div className="mt-8 text-center">
                  <Button
                    onClick={() => setCurrentStep(3)}
                    className="btn btn-primary"
                  >
                    Continue to Date & Time
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              )}
            </Card>
          )}

          {/* Step 3: Date & Time Selection */}
          {currentStep === 3 && (
            <Card className="p-8">
              <div className="flex items-center mb-8">
                <Button
                  onClick={() => setCurrentStep(2)}
                  variant="ghost"
                  className="mr-4"
                >
                  <ArrowLeft size={16} />
                </Button>
                <h2 className="heading-secondary">Select Date & Time</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="heading-tertiary mb-4">Choose Date</h3>
                  <CalendarComponent
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date(new Date().toDateString())}
                    className="border rounded-lg"
                  />
                </div>
                <div>
                  <h3 className="heading-tertiary mb-4">Available Times</h3>
                  {selectedDate ? (
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          variant={selectedTime === time ? "default" : "outline"}
                          className={`p-3 ${
                            selectedTime === time ? "bg-rose-500 text-white" : ""
                          }`}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">Please select a date first</p>
                  )}
                </div>
              </div>
              {selectedDate && selectedTime && (
                <div className="mt-8 text-center">
                  <Button
                    onClick={() => setCurrentStep(4)}
                    className="btn btn-primary"
                  >
                    Continue to Personal Details
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              )}
            </Card>
          )}

          {/* Step 4: Personal Details */}
          {currentStep === 4 && (
            <Card className="p-8">
              <div className="flex items-center mb-8">
                <Button
                  onClick={() => setCurrentStep(3)}
                  variant="ghost"
                  className="mr-4"
                >
                  <ArrowLeft size={16} />
                </Button>
                <h2 className="heading-secondary">Personal Details</h2>
              </div>
              <div className="max-w-2xl mx-auto space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notification Preference
                  </label>
                  <div className="space-y-2">
                    {[
                      { value: "email", label: "Email only" },
                      { value: "sms", label: "SMS only" },
                      { value: "both", label: "Both Email & SMS" },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          name="notification"
                          value={option.value}
                          checked={customerInfo.notification_preference === option.value}
                          onChange={(e) => setCustomerInfo({...customerInfo, notification_preference: e.target.value})}
                          className="mr-2"
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              {customerInfo.name && customerInfo.email && customerInfo.phone && (
                <div className="mt-8 text-center">
                  <Button
                    onClick={() => setCurrentStep(5)}
                    className="btn btn-primary"
                  >
                    Continue to Review
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              )}
            </Card>
          )}

          {/* Step 5: Review & Payment */}
          {currentStep === 5 && (
            <Card className="p-8">
              <div className="flex items-center mb-8">
                <Button
                  onClick={() => setCurrentStep(4)}
                  variant="ghost"
                  className="mr-4"
                >
                  <ArrowLeft size={16} />
                </Button>
                <h2 className="heading-secondary">Review & Payment</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Booking Summary */}
                <div>
                  <h3 className="heading-tertiary mb-4">Booking Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Service:</span>
                      <span className="font-semibold">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Technician:</span>
                      <span className="font-semibold">{selectedTechnician?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span className="font-semibold">{selectedDate?.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time:</span>
                      <span className="font-semibold">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="font-semibold">{calculateDuration()} minutes</span>
                    </div>
                  </div>

                  {/* Service Extras */}
                  {selectedService?.extras && selectedService.extras.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-semibold mb-3">Add Extras (Optional)</h4>
                      <div className="space-y-2">
                        {selectedService.extras.map((extra) => (
                          <div key={extra.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center">
                              <Button
                                onClick={() => handleExtraToggle(extra)}
                                variant="outline"
                                size="sm"
                                className="mr-3"
                              >
                                {selectedExtras.find(e => e.id === extra.id) ? <Minus size={16} /> : <Plus size={16} />}
                              </Button>
                              <div>
                                <div className="font-medium">{extra.name}</div>
                                <div className="text-sm text-gray-600">+{extra.duration_minutes} min</div>
                              </div>
                            </div>
                            <span className="font-semibold text-rose-600">+${extra.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Payment & Total */}
                <div>
                  <h3 className="heading-tertiary mb-4">Payment Method</h3>
                  <div className="space-y-3 mb-6">
                    <label className="flex items-center p-4 border rounded-lg cursor-pointer">
                      <input
                        type="radio"
                        name="payment"
                        value="online"
                        checked={paymentMethod === "online"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      <CreditCard className="mr-2" size={20} />
                      Pay Online (Card/PayPal)
                    </label>
                    <label className="flex items-center p-4 border rounded-lg cursor-pointer">
                      <input
                        type="radio"
                        name="payment"
                        value="in_person"
                        checked={paymentMethod === "in_person"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      Pay In-Person
                    </label>
                  </div>

                  {/* Price Breakdown */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-3">Price Breakdown</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>{selectedService?.name}</span>
                        <span>${selectedService?.price}</span>
                      </div>
                      {selectedExtras.map((extra) => (
                        <div key={extra.id} className="flex justify-between text-sm">
                          <span>{extra.name}</span>
                          <span>+${extra.price}</span>
                        </div>
                      ))}
                      <div className="border-t pt-2 flex justify-between font-bold text-lg">
                        <span>Total:</span>
                        <span className="text-rose-600">${calculateTotal()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn btn-primary px-8"
                >
                  {loading ? "Processing..." : paymentMethod === "online" ? "Pay & Book Now" : "Confirm Booking"}
                  {!loading && <ArrowRight className="ml-2" size={16} />}
                </Button>
              </div>
            </Card>
          )}

          {/* Step 6: Confirmation */}
          {currentStep === 6 && (
            <Card className="p-8 text-center">
              <CheckCircle className="text-green-500 w-16 h-16 mx-auto mb-6" />
              <h2 className="heading-secondary mb-4">Booking Confirmed!</h2>
              <p className="text-primary mb-8">
                Your appointment has been successfully booked. You will receive a confirmation {customerInfo.notification_preference === "both" ? "email and SMS" : customerInfo.notification_preference} shortly.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left max-w-md mx-auto">
                <h3 className="font-semibold mb-4">Appointment Details:</h3>
                <div className="space-y-2 text-sm">
                  <div><strong>Service:</strong> {selectedService?.name}</div>
                  <div><strong>Technician:</strong> {selectedTechnician?.name}</div>
                  <div><strong>Date:</strong> {selectedDate?.toLocaleDateString()}</div>
                  <div><strong>Time:</strong> {selectedTime}</div>
                  <div><strong>Duration:</strong> {calculateDuration()} minutes</div>
                  <div><strong>Total:</strong> ${calculateTotal()}</div>
                </div>
              </div>
              <div className="space-y-4">
                <Button
                  onClick={() => navigate("/")}
                  className="btn btn-primary"
                >
                  Back to Home
                </Button>
                <Button
                  onClick={() => {
                    setCurrentStep(1);
                    setSelectedService(null);
                    setSelectedTechnician(null);
                    setSelectedDate(null);
                    setSelectedTime(null);
                    setSelectedExtras([]);
                    setCustomerInfo({
                      name: "",
                      email: "",
                      phone: "",
                      notification_preference: "email",
                    });
                  }}
                  variant="outline"
                  className="ml-4"
                >
                  Book Another Appointment
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;