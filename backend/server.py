from fastapi import FastAPI, APIRouter, HTTPException, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, date, time, timezone
from enum import Enum

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Enums
class ServiceCategory(str, Enum):
    manicure = "manicure"
    pedicure = "pedicure"
    nail_art = "nail_art"
    spa_treatment = "spa_treatment"

class AppointmentStatus(str, Enum):
    pending = "pending"
    confirmed = "confirmed"
    cancelled = "cancelled"
    completed = "completed"

class NotificationMethod(str, Enum):
    email = "email"
    sms = "sms"
    both = "both"

# Helper functions
def prepare_for_mongo(data):
    """Convert Python date/time objects to ISO strings for MongoDB storage"""
    if isinstance(data.get('appointment_date'), date):
        data['appointment_date'] = data['appointment_date'].isoformat()
    if isinstance(data.get('appointment_time'), time):
        data['appointment_time'] = data['appointment_time'].strftime('%H:%M:%S')
    if isinstance(data.get('created_at'), datetime):
        data['created_at'] = data['created_at'].isoformat()
    return data

def parse_from_mongo(item):
    """Convert ISO strings back to Python date/time objects"""
    if isinstance(item.get('date'), str):
        item['date'] = datetime.fromisoformat(item['date']).date()
    if isinstance(item.get('time'), str):
        item['time'] = datetime.strptime(item['time'], '%H:%M:%S').time()
    if isinstance(item.get('created_at'), str):
        item['created_at'] = datetime.fromisoformat(item['created_at'])
    return item

# Models
class ServiceExtra(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: float
    duration_minutes: int

class Service(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    category: ServiceCategory
    price: float
    duration_minutes: int
    extras: List[ServiceExtra] = []
    is_active: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ServiceCreate(BaseModel):
    name: str
    description: str
    category: ServiceCategory
    price: float
    duration_minutes: int
    extras: List[ServiceExtra] = []

class Technician(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    bio: str
    profile_image: str
    skills: List[str]
    rating: float = 0.0
    services: List[str] = []  # Service IDs
    working_hours: dict = {}  # Day of week -> {start: "09:00", end: "17:00"}
    days_off: List[date] = []
    is_active: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TechnicianCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    bio: str
    profile_image: str
    skills: List[str]
    services: List[str] = []
    working_hours: dict = {}

class Customer(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    notification_preference: NotificationMethod = NotificationMethod.email
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CustomerCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    notification_preference: NotificationMethod = NotificationMethod.email

class Appointment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    customer_id: str
    technician_id: str
    service_id: str
    selected_extras: List[str] = []  # Extra IDs
    appointment_date: date
    appointment_time: time
    duration_minutes: int
    total_price: float
    status: AppointmentStatus = AppointmentStatus.pending
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AppointmentCreate(BaseModel):
    customer_id: str
    technician_id: str
    service_id: str
    selected_extras: List[str] = []
    appointment_date: date
    appointment_time: time
    notes: Optional[str] = None

class Admin(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    password_hash: str  # In production, use proper password hashing
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Manicure & Pedicure Services API"}

# Services endpoints
@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find({"is_active": True}).to_list(length=None)
    return [Service(**parse_from_mongo(service)) for service in services]

@api_router.post("/services", response_model=Service)
async def create_service(service_data: ServiceCreate):
    service = Service(**service_data.dict())
    service_dict = prepare_for_mongo(service.dict())
    await db.services.insert_one(service_dict)
    return service

@api_router.get("/services/{service_id}", response_model=Service)
async def get_service(service_id: str):
    service = await db.services.find_one({"id": service_id})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return Service(**parse_from_mongo(service))

# Technicians endpoints
@api_router.get("/technicians", response_model=List[Technician])
async def get_technicians():
    technicians = await db.technicians.find({"is_active": True}).to_list(length=None)
    return [Technician(**parse_from_mongo(technician)) for technician in technicians]

@api_router.post("/technicians", response_model=Technician)
async def create_technician(technician_data: TechnicianCreate):
    technician = Technician(**technician_data.dict())
    technician_dict = prepare_for_mongo(technician.dict())
    await db.technicians.insert_one(technician_dict)
    return technician

@api_router.get("/technicians/{technician_id}", response_model=Technician)
async def get_technician(technician_id: str):
    technician = await db.technicians.find_one({"id": technician_id})
    if not technician:
        raise HTTPException(status_code=404, detail="Technician not found")
    return Technician(**parse_from_mongo(technician))

# Customers endpoints
@api_router.post("/customers", response_model=Customer)
async def create_customer(customer_data: CustomerCreate):
    customer = Customer(**customer_data.dict())
    customer_dict = prepare_for_mongo(customer.dict())
    await db.customers.insert_one(customer_dict)
    return customer

# Appointments endpoints
@api_router.get("/appointments", response_model=List[Appointment])
async def get_appointments():
    appointments = await db.appointments.find().to_list(length=None)
    return [Appointment(**parse_from_mongo(appointment)) for appointment in appointments]

@api_router.post("/appointments", response_model=Appointment)
async def create_appointment(appointment_data: AppointmentCreate):
    # Get service to calculate duration and price
    service = await db.services.find_one({"id": appointment_data.service_id})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    total_duration = service["duration_minutes"]
    total_price = service["price"]
    
    # Add extras
    if appointment_data.selected_extras:
        for extra_id in appointment_data.selected_extras:
            # Find the extra in the service
            for extra in service.get("extras", []):
                if extra["id"] == extra_id:
                    total_duration += extra["duration_minutes"]
                    total_price += extra["price"]
                    break
    
    appointment = Appointment(
        **appointment_data.dict(),
        duration_minutes=total_duration,
        total_price=total_price
    )
    
    appointment_dict = prepare_for_mongo(appointment.dict())
    await db.appointments.insert_one(appointment_dict)
    return appointment

@api_router.get("/appointments/{appointment_id}", response_model=Appointment)
async def get_appointment(appointment_id: str):
    appointment = await db.appointments.find_one({"id": appointment_id})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return Appointment(**parse_from_mongo(appointment))

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()