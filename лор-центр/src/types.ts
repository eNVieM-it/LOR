export interface Service {
  id: string;
  title: string;
  category: 'ear' | 'nose' | 'throat' | 'pediatric' | 'surgery';
  description: string;
  price: number;
  duration: string;
  iconName: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  experience: number; // in years
  rating: number;
  image: string;
  education: string[];
  specialties: string[];
  bio: string;
}

export interface Review {
  id: string;
  patientName: string;
  date: string;
  rating: number;
  text: string;
  serviceName?: string;
}

export interface Symptom {
  id: string;
  name: string;
  category: 'ear' | 'nose' | 'throat' | 'general';
  description: string;
  possibleCauses: string[];
  recommendation: string;
  urgency: 'low' | 'medium' | 'high';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  doctorId: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
  createdAt: string;
}
