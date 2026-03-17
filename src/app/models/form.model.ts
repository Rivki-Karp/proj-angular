export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'password' | 'email' | 'number' | 'textarea';
  placeholder?: string;
  required?: boolean;
  pattern?: string;
  initialValue?: any;
}