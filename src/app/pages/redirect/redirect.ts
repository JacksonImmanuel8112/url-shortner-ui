import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UrlService } from '../../core/services/url'; 

@Component({
  selector: 'app-redirect',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './redirect.html'
})
export class Redirect implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private urlService: UrlService
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('shortCode');

    if (code) {
      this.urlService.getOriginalUrl(code).subscribe({
        next: (res) => {
          window.location.href = res.longUrl;
        },
        error: () => {
          alert('Invalid or expired URL');
        }
      });
    }
  }
}
