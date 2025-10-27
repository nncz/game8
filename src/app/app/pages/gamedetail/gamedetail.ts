import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { GameService } from '../../services/game.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-game-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gamedetail.html',
  styleUrls: ['./gamedetail.scss']
})
export class GameDetail implements OnInit {
  game: any = null;
  loading = true;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private gameService: GameService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadGame(Number(id));
  }

  loadGame(id: number) {
    this.loading = true;
    this.gameService.getGame(id).subscribe({
      next: (data) => {
        this.game = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('โหลดข้อมูลเกมไม่สำเร็จ:', err);
        this.loading = false;
      }
    });
  }

  // ✅ ฟังก์ชันซื้อเกม
  buyGame() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('กรุณาเข้าสู่ระบบก่อนทำการซื้อเกม');
      return;
    }

    console.log('🎮 ซื้อเกม ID:', this.game?.id);

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    // ✅ ต้องเปลี่ยนจาก { game_id: ... } เป็น { game_ids: [ ... ] }
    const body = { game_ids: [this.game?.id] };

    this.http.post(`${environment.apiUrl}/wallet/purchase`, body, { headers }).subscribe({
      next: (res: any) => {
        this.successMessage = res.message || 'ซื้อเกมสำเร็จ!';
        console.log('💰 ยอดเงินคงเหลือ:', res.balance);
        alert(`✅ ${this.successMessage}\nยอดเงินคงเหลือ: ${res.balance}`);
      },
      error: (err: any) => {
        console.error('❌ ซื้อเกมล้มเหลว:', err);
        this.errorMessage = err.error?.message || 'เกิดข้อผิดพลาดในการซื้อเกม';
        alert(`❌ ${this.errorMessage}`);
      }
    });
  }
}
