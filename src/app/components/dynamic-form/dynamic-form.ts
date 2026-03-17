import { Component, input, output, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormField } from '../../models/form.model';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dynamic-form.html',
  styleUrls: ['./dynamic-form.css']
})
export class DynamicFormComponent implements OnInit {
  // Inputs
  fields = input.required<FormField[]>();
  submitLabel = input<string>('שלח');
  isLoading = input<boolean>(false);

  // Output
  formSubmit = output<any>();

  // State - מאתחלים כאובייקט ריק
  formValues = signal<Record<string, any>>({});

  ngOnInit(): void {
    // כאן ה-fields() כבר זמין וניתן לקרוא אותו בבטחה
    this.initializeForm();
  }

  private initializeForm(): void {
    const initial: Record<string, any> = {};
    this.fields().forEach(f => {
      initial[f.name] = f.initialValue ?? '';
    });
    this.formValues.set(initial);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    // שולחים עותק של הערכים הנוכחיים
    this.formSubmit.emit({ ...this.formValues() });
  }
  updateValue(fieldName: string, value: any) {
    this.formValues.update(prev => ({
      ...prev,
      [fieldName]: value
    }));
  }
}