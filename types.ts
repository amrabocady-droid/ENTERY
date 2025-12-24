
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  timestamp: number;
}

export enum FormStatus {
  IDLE = 'IDLE',
  SUBMITTING = 'SUBMITTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
