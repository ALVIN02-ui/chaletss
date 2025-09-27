export interface Experience {
  id: number;
  title: string;
  description: string;
  duration: string;
  groupSize: string;
  price: string;
  image: string;
  icon: any;
  highlights: string[];
  includes: string[];
}

export interface ExperiencePackage {
  name: string;
  duration: string;
  price: string;
  experiences: string[];
  includes: string[];
}

export interface BookingFormData {
  experienceId: number;
  experienceTitle: string;
  selectedDate: Date | null;
  numberOfGuests: number;
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialRequests: string;
  };
  totalAmount: number;
}