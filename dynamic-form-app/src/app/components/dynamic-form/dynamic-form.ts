import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { FormField } from '../../models/form-field.model';

@Component({
  selector: 'app-dynamic-form',
  standalone: false,
  templateUrl: './dynamic-form.html',
  styleUrl: './dynamic-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicForm implements OnInit, OnChanges {

  @Input() schema: FormField[] = [];
  @Input() initialValues: any = null;
  @Output() formSubmit = new EventEmitter<any>();
  @Output() formChange = new EventEmitter<any>();

  dynamicForm!: FormGroup;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.buildForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['schema'] && !changes['schema'].firstChange) {
      this.buildForm();
    }
    
    if (changes['initialValues'] && this.dynamicForm) {
      this.patchFormValues();
    }
  }

  private buildForm(): void {
    const formControls: { [key: string]: FormControl } = {};

    this.schema.forEach(field => {
      const validators = this.getValidators(field);
      const initialValue = this.initialValues?.[field.name] ?? field.value ?? '';
      
      formControls[field.name] = new FormControl(initialValue, validators);
    });

    this.dynamicForm = new FormGroup(formControls);

    this.dynamicForm.valueChanges.subscribe(values => {
      this.formChange.emit(values);
    });

    if (this.initialValues) {
      this.patchFormValues();
    }

    this.cdr.markForCheck();
  }

  private getValidators(field: FormField): any[] {
    const validators = [];

    if (field.required) {
      validators.push(Validators.required);
    }

    if (field.type === 'email') {
      validators.push(Validators.email);
    }

    if (field.minLength) {
      validators.push(Validators.minLength(field.minLength));
    }

    if (field.maxLength) {
      validators.push(Validators.maxLength(field.maxLength));
    }

    if (field.pattern) {
      validators.push(Validators.pattern(field.pattern));
    }

    return validators;
  }

  private patchFormValues(): void {
    if (this.initialValues && this.dynamicForm) {
      this.dynamicForm.patchValue(this.initialValues, { emitEvent: false });
      this.cdr.markForCheck();
    }
  }

  onSubmit(): void {
    if (this.dynamicForm.valid) {
      this.formSubmit.emit(this.dynamicForm.value);
    } else {
      Object.keys(this.dynamicForm.controls).forEach(key => {
        this.dynamicForm.get(key)?.markAsTouched();
      });
      this.cdr.markForCheck();
    }
  }

  getErrorMessage(fieldName: string, field: FormField): string {
    const control = this.dynamicForm.get(fieldName);
    
    if (control?.hasError('required')) {
      return `${field.label} is required`;
    }
    
    if (control?.hasError('email')) {
      return 'Please enter a valid email address';
    }
    
    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `${field.label} must be at least ${minLength} characters`;
    }
    
    if (control?.hasError('maxlength')) {
      const maxLength = control.errors?.['maxlength'].requiredLength;
      return `${field.label} must not exceed ${maxLength} characters`;
    }
    
    if (control?.hasError('pattern')) {
      return `${field.label} format is invalid`;
    }
    
    return '';
  }

  hasError(fieldName: string): boolean {
    const control = this.dynamicForm.get(fieldName);
    return !!(control && control.invalid && control.touched);
  }

  resetForm(): void {
    this.dynamicForm.reset();
    this.cdr.markForCheck();
  }

  trackByName(index: number,field: FormField): string {
  return field.name;
}
}
