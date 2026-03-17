import { Component, inject } from '@angular/core';
import { AuthStore } from '../../store/auth.store';
import { FormField } from '../../models/form.model';
import { DynamicFormComponent } from '../dynamic-form/dynamic-form';
import { CourseCardComponent } from "../course-card/course-card";


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [DynamicFormComponent, CourseCardComponent],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  authStore = inject(AuthStore);

  loginFields: FormField[] = [
    { name: 'email', label: 'אימייל', type: 'email', placeholder: 'example@mail.com' },
    { name: 'password', label: 'סיסמה', type: 'password' }
  ];

  onLogin(data: any) {
    this.authStore.login(data);
  }
}