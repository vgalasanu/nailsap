import requests
import sys
from datetime import datetime, date, time
import json

class GlowSpaAPITester:
    def __init__(self, base_url="https://glowspa.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.created_ids = {
            'services': [],
            'technicians': [],
            'customers': [],
            'appointments': []
        }

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response: {json.dumps(response_data, indent=2, default=str)}")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"Error response: {json.dumps(error_data, indent=2)}")
                except:
                    print(f"Error response: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.run_test("Root API Endpoint", "GET", "", 200)

    def test_services_api(self):
        """Test Services API endpoints"""
        print("\n" + "="*50)
        print("TESTING SERVICES API")
        print("="*50)
        
        # Test GET services (initially empty)
        success, services = self.run_test("Get Services (Empty)", "GET", "services", 200)
        
        # Test CREATE service
        service_data = {
            "name": "Classic Manicure",
            "description": "A relaxing classic manicure with nail shaping, cuticle care, and polish application",
            "category": "manicure",
            "price": 35.0,
            "duration_minutes": 45,
            "extras": [
                {
                    "name": "French Tips",
                    "description": "Classic French tip design",
                    "price": 10.0,
                    "duration_minutes": 15
                }
            ]
        }
        
        success, service = self.run_test("Create Service", "POST", "services", 200, service_data)
        if success and 'id' in service:
            service_id = service['id']
            self.created_ids['services'].append(service_id)
            
            # Test GET individual service
            self.run_test("Get Individual Service", "GET", f"services/{service_id}", 200)
        
        # Test GET services (should now have one)
        self.run_test("Get Services (With Data)", "GET", "services", 200)
        
        return success

    def test_technicians_api(self):
        """Test Technicians API endpoints"""
        print("\n" + "="*50)
        print("TESTING TECHNICIANS API")
        print("="*50)
        
        # Test GET technicians (initially empty)
        success, technicians = self.run_test("Get Technicians (Empty)", "GET", "technicians", 200)
        
        # Test CREATE technician
        technician_data = {
            "name": "Sarah Johnson",
            "email": "sarah@glowspa.com",
            "phone": "+1-555-0123",
            "bio": "Expert nail technician with 8+ years of experience specializing in nail art and luxury treatments",
            "profile_image": "https://images.unsplash.com/photo-1594824388853-e0c8e0e0e0e0",
            "skills": ["Manicure", "Pedicure", "Nail Art", "Gel Polish"],
            "services": [],
            "working_hours": {
                "monday": {"start": "09:00", "end": "17:00"},
                "tuesday": {"start": "09:00", "end": "17:00"},
                "wednesday": {"start": "09:00", "end": "17:00"},
                "thursday": {"start": "09:00", "end": "17:00"},
                "friday": {"start": "09:00", "end": "17:00"}
            }
        }
        
        success, technician = self.run_test("Create Technician", "POST", "technicians", 200, technician_data)
        if success and 'id' in technician:
            technician_id = technician['id']
            self.created_ids['technicians'].append(technician_id)
            
            # Test GET individual technician
            self.run_test("Get Individual Technician", "GET", f"technicians/{technician_id}", 200)
        
        # Test GET technicians (should now have one)
        self.run_test("Get Technicians (With Data)", "GET", "technicians", 200)
        
        return success

    def test_customers_api(self):
        """Test Customers API endpoints"""
        print("\n" + "="*50)
        print("TESTING CUSTOMERS API")
        print("="*50)
        
        # Test CREATE customer
        customer_data = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "phone": "+1-555-0199",
            "notification_preference": "email"
        }
        
        success, customer = self.run_test("Create Customer", "POST", "customers", 200, customer_data)
        if success and 'id' in customer:
            customer_id = customer['id']
            self.created_ids['customers'].append(customer_id)
        
        return success

    def test_appointments_api(self):
        """Test Appointments API endpoints"""
        print("\n" + "="*50)
        print("TESTING APPOINTMENTS API")
        print("="*50)
        
        # Test GET appointments (initially empty)
        success, appointments = self.run_test("Get Appointments (Empty)", "GET", "appointments", 200)
        
        # Need service, technician, and customer IDs for appointment
        if not (self.created_ids['services'] and self.created_ids['technicians'] and self.created_ids['customers']):
            print("❌ Cannot test appointments - missing required service, technician, or customer")
            return False
        
        # Test CREATE appointment
        appointment_data = {
            "customer_id": self.created_ids['customers'][0],
            "technician_id": self.created_ids['technicians'][0],
            "service_id": self.created_ids['services'][0],
            "selected_extras": [],
            "appointment_date": "2024-12-20",
            "appointment_time": "14:00:00",
            "notes": "First time customer"
        }
        
        success, appointment = self.run_test("Create Appointment", "POST", "appointments", 200, appointment_data)
        if success and 'id' in appointment:
            appointment_id = appointment['id']
            self.created_ids['appointments'].append(appointment_id)
            
            # Test GET individual appointment
            self.run_test("Get Individual Appointment", "GET", f"appointments/{appointment_id}", 200)
        
        # Test GET appointments (should now have one)
        self.run_test("Get Appointments (With Data)", "GET", "appointments", 200)
        
        return success

    def test_error_handling(self):
        """Test error handling for invalid requests"""
        print("\n" + "="*50)
        print("TESTING ERROR HANDLING")
        print("="*50)
        
        # Test non-existent service
        self.run_test("Get Non-existent Service", "GET", "services/invalid-id", 404)
        
        # Test non-existent technician
        self.run_test("Get Non-existent Technician", "GET", "technicians/invalid-id", 404)
        
        # Test non-existent appointment
        self.run_test("Get Non-existent Appointment", "GET", "appointments/invalid-id", 404)
        
        # Test invalid service creation (missing required fields)
        invalid_service = {"name": "Invalid Service"}  # Missing required fields
        self.run_test("Create Invalid Service", "POST", "services", 422, invalid_service)

def main():
    print("🧪 Starting GlowSpa API Testing...")
    print("="*60)
    
    tester = GlowSpaAPITester()
    
    # Test all API endpoints
    tester.test_root_endpoint()
    tester.test_services_api()
    tester.test_technicians_api()
    tester.test_customers_api()
    tester.test_appointments_api()
    tester.test_error_handling()
    
    # Print final results
    print("\n" + "="*60)
    print("📊 FINAL TEST RESULTS")
    print("="*60)
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print(f"❌ {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())