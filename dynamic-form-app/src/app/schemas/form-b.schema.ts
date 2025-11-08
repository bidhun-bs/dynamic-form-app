import { FormField } from '../models/form-field.model';

export const FORM_B_SCHEMA: FormField[] = [
  {
    type: 'text',
    label: 'Username',
    name: 'username',
    required: true,
    placeholder: 'Choose a username',
    minLength: 4
  },
  {
    type: 'password',
    label: 'Password',
    name: 'password',
    required: true,
    placeholder: 'Enter a strong password',
    minLength: 8
  },
  {
    type: 'select',
    label: 'Country',
    name: 'country',
    required: true,
    options: [
      { label: 'Select Country', value: '' },
      { label: 'India', value: 'IN' },
      { label: 'United States', value: 'US' },
      { label: 'United Kingdom', value: 'UK' },
      { label: 'Canada', value: 'CA' }
    ]
  },
  {
    type: 'checkbox',
    label: 'Remember Me',
    name: 'remember',
    value: false
  }
];
