export interface Topic {
  id: string;
  title: string;
  classLevel: 'Class 11' | 'Class 12';
  description: string;
  subTopics: string[];
  iconName: string; // Lucide icon name
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface ExperienceItem {
  id: string;
  yearRange: string;
  role: string;
  institution: string;
  description: string;
  skills: string[];
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export interface BookingFormData {
  studentName: string;
  parentEmail: string;
  phoneNumber: string;
  classLevel: 'Class 11' | 'Class 12';
  preferredTopic: string;
  preferredTimeSlot: string;
  message?: string;
}
