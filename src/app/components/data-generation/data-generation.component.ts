import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-data-generation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './data-generation.component.html',
  styleUrls: ['./data-generation.component.css']
})
export class DataGenerationComponent {
  recordCount: number = 1000000;
  isLoading = false;
  message = '';
  generatedFilePath = '';

  constructor(private apiService: ApiService) {}

  generate() {
    this.isLoading = true;
    this.message = '';
    this.apiService.generateData(this.recordCount).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.message = res.message;
        this.generatedFilePath = res.filePath;
      },
      error: (err) => {
        this.isLoading = false;
        this.message = 'Error: ' + (err.error?.error || err.message);
      }
    });
  }
}
