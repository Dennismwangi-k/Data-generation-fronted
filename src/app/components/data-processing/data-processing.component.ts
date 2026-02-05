import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-data-processing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-processing.component.html',
  styleUrls: ['../data-generation/data-generation.component.css'] // Reuse CSS
})
export class DataProcessingComponent {
  selectedFile: File | null = null;
  isLoading = false;
  message = '';
  processedFilePath = '';

  constructor(private apiService: ApiService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  process() {
    if (!this.selectedFile) return;
    
    this.isLoading = true;
    this.message = '';
    
    this.apiService.processData(this.selectedFile).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.message = res.message;
        this.processedFilePath = res.csvPath;
      },
      error: (err) => {
        this.isLoading = false;
        this.message = 'Error: ' + (err.error?.error || err.message);
      }
    });
  }
}
