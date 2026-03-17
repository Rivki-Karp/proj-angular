import { Component, inject } from '@angular/core';
import { AuthStore } from '../../store/auth.store';
import { FormField } from '../../models/form.model';
import { DynamicFormComponent } from '../dynamic-form/dynamic-form';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, DynamicFormComponent],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  authStore = inject(AuthStore);

  // הגדרת השדות עבור הטופס הגנרי
  registerFields: FormField[] = [
    { name: 'email', label: 'email', type: 'email', placeholder: 'your@email.com' },
    { name: 'password', label: 'password', type: 'password' },
    { name: 'confirmPassword', label: 'confirm password', type: 'password' }
  ];

  onRegister(data: any) {

    if (data.password !== data.confirmPassword) {
      alert('the passwords do not match');
      return;
    }

    this.authStore.register({
      email: data.email,
      password: data.password
    });
  }
}