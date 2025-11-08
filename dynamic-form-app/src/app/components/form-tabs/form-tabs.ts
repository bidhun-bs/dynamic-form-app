import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormState } from '../../services/form-state';
import { FORM_A_SCHEMA } from '../../schemas/form-a.schema';
import { FORM_B_SCHEMA } from '../../schemas/form-b.schema';
import { FormField } from '../../models/form-field.model';

@Component({
  selector: 'app-form-tabs',
  standalone: false,
  templateUrl: './form-tabs.html',
  styleUrl: './form-tabs.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormTabs implements OnInit {
  
  formASchema: FormField[] = FORM_A_SCHEMA;
  formBSchema: FormField[] = FORM_B_SCHEMA;
  
  formAData: any = null;
  formBData: any = null;
  
  selectedTabIndex = 0;

  constructor(
    private formStateService: FormState,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFormData();
  }

  private loadFormData(): void {
    this.formAData = this.formStateService.getTabFormData('formA');
    this.formBData = this.formStateService.getTabFormData('formB');
    this.cdr.markForCheck();
  }

  onFormASubmit(formData: any): void {
    console.log('Form A submitted:', formData);
    this.formStateService.saveTabFormData('formA', formData);
    this.showSuccessMessage('Form A submitted successfully!');
  }

  onFormBSubmit(formData: any): void {
    console.log('Form B submitted:', formData);
    this.formStateService.saveTabFormData('formB', formData);
    this.showSuccessMessage('Form B submitted successfully!');
  }

  onFormAChange(formData: any): void {
    this.formStateService.saveTabFormData('formA', formData);
  }

  onFormBChange(formData: any): void {
    this.formStateService.saveTabFormData('formB', formData);
  }

  onTabChange(index: number): void {
    this.selectedTabIndex = index;
    console.log('Switched to tab:', index === 0 ? 'Form A' : 'Form B');
    this.cdr.markForCheck();
  }

  private showSuccessMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }
}
