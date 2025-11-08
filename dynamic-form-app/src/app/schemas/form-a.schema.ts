import { FormField } from '../models/form-field.model';

export const FORM_A_SCHEMA: FormField[] = [
  {
    type: 'text',
    label: 'Full Name',
    name: 'fullName',
    required: true,
    placeholder: 'Enter your full name',
    minLength: 3
  },
  {
    type: 'email',
    label: 'Email',
    name: 'email',
    required: true,
    placeholder: 'Enter your email address'
  },
  {
    type: 'number',
    label: 'Age',
    name: 'age',
    placeholder: 'Enter your age'
  },
  {
    type: 'checkbox',
    label: 'Subscribe to newsletter',
    name: 'subscribe',
    value: false
  }
];
