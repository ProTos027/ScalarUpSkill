import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: false,
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm implements OnInit {
  studentForm: FormGroup;
  isEdit = false;
  studentId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  ngOnInit(): void {
    this.studentId = +this.route.snapshot.params['id'];
    if (this.studentId) {
      this.isEdit = true;
      this.studentService.getStudent(this.studentId).subscribe({
        next: (student) => this.studentForm.patchValue(student),
        error: (err: any) => console.error('Error loading student', err)
      });
    }
  }

  onSubmit(): void {
    if (this.studentForm.valid) {
      const student: Student = {
        ...this.studentForm.value,
        studentId: this.studentId || 0,
        result: this.studentForm.value.marks >= 50 ? 'Pass' : 'Fail'
      };

      if (this.isEdit) {
        this.studentService.updateStudent(this.studentId!, student).subscribe({
          next: () => this.router.navigate(['/']),
          error: (err: any) => console.error('Error saving student', err)
        });
      } else {
        this.studentService.addStudent(student).subscribe({
          next: () => this.router.navigate(['/']),
          error: (err: any) => console.error('Error saving student', err)
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }

  get f() {
    return this.studentForm.controls;
  }
}
