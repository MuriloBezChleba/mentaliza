
export enum UserRole {
  PATIENT = 'PATIENT',
  FAMILY = 'FAMILY',
  CLINIC = 'CLINIC',
  EMPLOYER = 'EMPLOYER',
  NONE = 'NONE',
}

export interface Message {
  sender: 'user' | 'bot';
  text: string;
}
