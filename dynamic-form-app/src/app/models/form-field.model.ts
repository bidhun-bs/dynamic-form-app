export interface FormField {
  type: 'text' | 'email' | 'password' | 'number' | 'checkbox' | 'select' | 'textarea';
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  value?: any;
  options?: { label: string; value: any }[];
  minLength?: number;
  maxLength?: number;
  pattern?: string;
}

export interface FormSchema {
  fields: FormField[];
}

export interface TabFormData {
  [tabId: string]: any;
}

