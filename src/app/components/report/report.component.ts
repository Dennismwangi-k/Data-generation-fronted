import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent implements OnInit {
  students: any[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  
  searchId: number | undefined;
  filterClass: string = '';
  classes = ['Class1', 'Class2', 'Class3', 'Class4', 'Class5'];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.apiService.getReport(this.page, this.size, this.searchId, this.filterClass).subscribe({
      next: (res) => {
        this.students = res.content;
        this.totalPages = res.totalPages;
      }
    });
  }

  onPageChange(newPage: number) {
    if (newPage >= 0 && newPage < this.totalPages) {
      this.page = newPage;
      this.loadData();
    }
  }

  onFilter() {
    this.page = 0;
    this.loadData();
  }

  export(format: string) {
    this.apiService.exportReport(format, this.searchId, this.filterClass).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `report.${format}`;
        a.click();
        window.URL.revokeObjectURL(url);
      }
    });
  }
}
