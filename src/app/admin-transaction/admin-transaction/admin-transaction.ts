import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-admin-transaction',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-transaction.html',
  styleUrls: ['./admin-transaction.scss']
})
export class AdminTransaction implements OnInit {
  transactions: any[] = [];
  searchTerm = '';
  loading = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadTransactions();
  }

  loadTransactions() {
    this.loading = true;
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get<any[]>(`${environment.apiUrl}/admin/transactions?search=${this.searchTerm}`, { headers })
      .subscribe({
        next: (data) => {
          this.transactions = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('โหลดธุรกรรมไม่สำเร็จ:', err);
          this.loading = false;
        }
      });
  }
}
