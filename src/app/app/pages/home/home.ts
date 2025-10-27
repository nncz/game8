import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  games: any[] = [];
  categories: any[] = [];
  searchTerm = '';
  selectedCategory = '';
  loading = false;

  constructor(private gameService: GameService, private router: Router) {}

  ngOnInit() {
    this.loadGames();
    this.loadCategories();
  }

  // โหลดเกมทั้งหมด
  loadGames() {
    this.loading = true;
    this.gameService.getGames().subscribe({
      next: (data) => {
        this.games = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('โหลดข้อมูลเกมไม่สำเร็จ:', err);
        this.loading = false;
      }
    });
  }

  // โหลดประเภทเกมทั้งหมด
  loadCategories() {
    this.gameService.getCategories().subscribe({
      next: (data) => (this.categories = data),
      error: (err) => console.error('โหลดประเภทเกมไม่สำเร็จ:', err)
    });
  }

  // 🔍 ค้นหาจากชื่อเกม + ประเภท
  search() {
    const search = this.searchTerm.trim();
    const category = this.selectedCategory;

    if (!search && !category) {
      this.loadGames();
      return;
    }

    this.loading = true;
    this.gameService.searchGames(search, category).subscribe({
      next: (data) => {
        this.games = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('ค้นหาไม่สำเร็จ:', err);
        this.loading = false;
      }
    });
  }

  // 🟢 เมื่อเปลี่ยนประเภทเกม — แสดงเฉพาะประเภทนั้นทันที
  filterByCategory() {
    if (!this.selectedCategory) {
      this.loadGames();
      return;
    }

    this.loading = true;
    this.gameService.getGames(undefined, this.selectedCategory).subscribe({
      next: (data) => {
        this.games = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('โหลดเกมตามประเภทไม่สำเร็จ:', err);
        this.loading = false;
      }
    });
  }

  goToCart() {
    alert('🛒 ยังไม่เปิดให้ใช้งานฟีเจอร์ตะกร้า');
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

  goToGameDetail(id: number) {
    this.router.navigate(['/game', id]);
  }

  // 🚪 ปุ่มล็อกเอาท์
  logout() {
    if (confirm('คุณต้องการออกจากระบบใช่ไหม?')) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      this.router.navigate(['/login']);
    }
  }
}
