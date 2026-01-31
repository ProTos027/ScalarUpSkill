import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private apiUrl = 'http://localhost:5000/api/students'; // Assuming backend URL

  constructor() {}

  getStudents(): Observable<Student[]> {
    // Mock: return empty array for now
    return of([]);
  }

  getStudent(id: number): Observable<Student> {
    // Mock: return a sample student
    const student: Student = { studentId: id, name: 'Sample', email: 'sample@example.com', course: 'Sample Course', marks: 75, result: 'Pass' };
    return of(student);
  }

  addStudent(student: Student): Observable<Student> {
    // Mock: just return the student
    return of(student);
  }

  updateStudent(id: number, student: Student): Observable<void> {
    // Mock: do nothing
    return of(void 0);
  }

  deleteStudent(id: number): Observable<void> {
    // Mock: do nothing
    return of(void 0);
  }
}
