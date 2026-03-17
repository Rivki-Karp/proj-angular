import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseResponse } from '../../models/course.model';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.css']
})
export class CourseCardComponent {
  // מקבל את נתוני הקורס כסיגנל
  course = input.required<CourseResponse>();
  
  // האם המשתמש כבר רשום לקורס הזה? (משפיע על כפתור ההרשמה)
  isEnrolled = input<boolean>(false);
  
  // אירוע לחיצה על הרשמה/צפייה
  action = output<string>(); 

  onAction() {
    this.action.emit(this.course().id);
  }
}