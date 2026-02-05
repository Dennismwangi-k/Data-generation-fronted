import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-data-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-upload.component.html',
  styleUrls: ['../data-generation/data-generation.component.css'] // Reuse CSS
})
export class DataUploadComponent {
  selectedFile: File | null = null;
  isLoading = false;
  message = '';
  recordsSaved = 0;

  constructor(private apiService: ApiService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  upload() {
    if (!this.selectedFile) return;
    
    this.isLoading = true;
    this.message = '';
    
    this.apiService.uploadData(this.selectedFile).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.message = res.message;
        this.recordsSaved = res.recordsSaved;
      },
      error: (err) => {
        this.isLoading = false;
        this.message = 'Error: ' + (err.error?.error || err.message);
      }
    });
  }
}
