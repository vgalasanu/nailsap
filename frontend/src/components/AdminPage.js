import React, { useState } from "react";
import { 
  Users, 
  Calendar, 
  Settings, 
  BarChart3, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Clock,
  DollarSign,
  Star,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [activeTab, setActiveTab] = useState("dashboard");

  // Mock data for dashboard
  const mockStats = {
    todayAppointments: 12,
    weeklyRevenue: 2850,
    averageRating: 4.8,
    activeServices: 6,
  };

  const mockRecentAppointments = [
    {
      id: 1,
      customerName: "Sarah Johnson",
      service: "Classic Manicure",
      technician: "Emma Rodriguez",
      time: "10:00 AM",
      status: "confirmed",
      price: 35,
    },
    {
      id: 2,
      customerName: "Emily Chen",
      service: "Spa Pedicure",
      technician: "Sophia Chen",
      time: "11:30 AM",
      status: "pending",
      price: 55,
    },
    {
      id: 3,
      customerName: "Maria Rodriguez",
      service: "Gel Manicure",
      technician: "Isabella Martinez",
      time: "2:00 PM",
      status: "completed",
      price: 45,
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple authentication - in production, use proper authentication
    if (credentials.username === "admin" && credentials.password === "admin123") {
      setIsAuthenticated(true);
    } else {
      alert("Invalid credentials. Use: admin / admin123");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h1 className="heading-secondary mb-2">Admin Login</h1>
            <p className="text-gray-600">Please sign in to access the admin panel</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                placeholder="Enter username"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                placeholder="Enter password"
                required
              />
            </div>
            <Button type="submit" className="w-full btn btn-primary">
              Sign In
            </Button>
          </form>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Demo Credentials:</strong><br />
              Username: admin<br />
              Password: admin123
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="heading-primary">Admin Dashboard</h1>
            <p className="text-gray-600">Manage your spa business</p>
          </div>
          <Button
            onClick={() => setIsAuthenticated(false)}
            variant="outline"
            className="text-red-600 border-red-600 hover:bg-red-50"
          >
            Logout
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="technicians">Technicians</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Today's Appointments</p>
                    <p className="text-3xl font-bold text-gray-900">{mockStats.todayAppointments}</p>
                  </div>
                  <Calendar className="text-rose-500" size={32} />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Weekly Revenue</p>
                    <p className="text-3xl font-bold text-gray-900">${mockStats.weeklyRevenue}</p>
                  </div>
                  <DollarSign className="text-green-500" size={32} />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Average Rating</p>
                    <p className="text-3xl font-bold text-gray-900">{mockStats.averageRating}</p>
                  </div>
                  <Star className="text-yellow-500" size={32} />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Active Services</p>
                    <p className="text-3xl font-bold text-gray-900">{mockStats.activeServices}</p>
                  </div>
                  <Settings className="text-blue-500" size={32} />
                </div>
              </Card>
            </div>

            {/* Recent Appointments */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-tertiary">Recent Appointments</h2>
                <Button className="btn btn-primary" size="sm">
                  <Plus size={16} className="mr-2" />
                  New Appointment
                </Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3">Customer</th>
                      <th className="text-left py-3">Service</th>
                      <th className="text-left py-3">Technician</th>
                      <th className="text-left py-3">Time</th>
                      <th className="text-left py-3">Status</th>
                      <th className="text-left py-3">Price</th>
                      <th className="text-left py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockRecentAppointments.map((appointment) => (
                      <tr key={appointment.id} className="border-b hover:bg-gray-50">
                        <td className="py-3">{appointment.customerName}</td>
                        <td className="py-3">{appointment.service}</td>
                        <td className="py-3">{appointment.technician}</td>
                        <td className="py-3">{appointment.time}</td>
                        <td className="py-3">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {appointment.status === 'confirmed' && <CheckCircle size={12} className="mr-1" />}
                            {appointment.status === 'pending' && <AlertCircle size={12} className="mr-1" />}
                            {appointment.status === 'completed' && <CheckCircle size={12} className="mr-1" />}
                            {appointment.status}
                          </span>
                        </td>
                        <td className="py-3">${appointment.price}</td>
                        <td className="py-3">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye size={14} />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-tertiary">Appointment Management</h2>
                <Button className="btn btn-primary">
                  <Plus size={16} className="mr-2" />
                  New Appointment
                </Button>
              </div>
              <div className="text-center py-12 text-gray-500">
                <Calendar size={48} className="mx-auto mb-4 opacity-50" />
                <p>Appointment management interface would be implemented here</p>
                <p className="text-sm">Features: Calendar view, booking management, status updates</p>
              </div>
            </Card>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-tertiary">Service Management</h2>
                <Button className="btn btn-primary">
                  <Plus size={16} className="mr-2" />
                  Add Service
                </Button>
              </div>
              <div className="text-center py-12 text-gray-500">
                <Settings size={48} className="mx-auto mb-4 opacity-50" />
                <p>Service management interface would be implemented here</p>
                <p className="text-sm">Features: Add/edit services, pricing, categories, extras</p>
              </div>
            </Card>
          </TabsContent>

          {/* Technicians Tab */}
          <TabsContent value="technicians">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-tertiary">Technician Management</h2>
                <Button className="btn btn-primary">
                  <Plus size={16} className="mr-2" />
                  Add Technician
                </Button>
              </div>
              <div className="text-center py-12 text-gray-500">
                <Users size={48} className="mx-auto mb-4 opacity-50" />
                <p>Technician management interface would be implemented here</p>
                <p className="text-sm">Features: Staff profiles, schedules, skills, performance</p>
              </div>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-tertiary">Reports & Analytics</h2>
                <Button variant="outline">
                  Export Data
                </Button>
              </div>
              <div className="text-center py-12 text-gray-500">
                <BarChart3 size={48} className="mx-auto mb-4 opacity-50" />
                <p>Reports and analytics interface would be implemented here</p>
                <p className="text-sm">Features: Revenue reports, popular services, technician performance</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPage;