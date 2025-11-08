import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TabFormData } from '../models/form-field.model';

@Injectable({
  providedIn: 'root',
})
export class FormState {
  
  private readonly STORAGE_KEY = 'dynamic-form-data';
  private formDataSubject = new BehaviorSubject<TabFormData>(this.loadFromStorage());
  public formData$: Observable<TabFormData> = this.formDataSubject.asObservable();

  constructor() {
    console.log('FormStateService initialized');
  }

  getFormData(): TabFormData {
    return this.formDataSubject.getValue();
  }

  getTabFormData(tabId: string): any {
    const allData = this.formDataSubject.getValue();
    return allData[tabId] || null;
  }

  saveTabFormData(tabId: string, formData: any): void {
    const currentData = this.formDataSubject.getValue();
    const updatedData = {
      ...currentData,
      [tabId]: formData
    };
    
    this.formDataSubject.next(updatedData);
    this.saveToStorage(updatedData);
    
    console.log(`Form data saved for tab: ${tabId}`, formData);
  }

  clearTabFormData(tabId: string): void {
    const currentData = this.formDataSubject.getValue();
    const updatedData = { ...currentData };
    delete updatedData[tabId];
    
    this.formDataSubject.next(updatedData);
    this.saveToStorage(updatedData);
    
    console.log(`Form data cleared for tab: ${tabId}`);
  }

  clearAllFormData(): void {
    this.formDataSubject.next({});
    localStorage.removeItem(this.STORAGE_KEY);
    console.log('All form data cleared');
  }

  private saveToStorage(data: TabFormData): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  private loadFromStorage(): TabFormData {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return {};
    }
  }
}


