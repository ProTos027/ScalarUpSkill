import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-step',
  standalone: false,
  templateUrl: './step.html',
  styleUrl: './step.css',
})
export class Step {
  @Input() stepNumber: string = '';
  @Input() icon: string = '';
  @Input() title: string = '';
  @Input() description: string = '';
}