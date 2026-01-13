
export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface RegistrationData {
  fullName: string;
  email: string;
  phone: string;
  ageGroup: string;
  maritalStatus: string;
  churchName: string;
}

export interface Speaker {
  name: string;
  title: string;
  image: string;
}
