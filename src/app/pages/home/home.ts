import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UrlService } from '../../core/services/url';  
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html'
})
export class Home {
  longUrl = '';
  shortUrl = '';
  loading = false;
  error = '';

  constructor(private urlService: UrlService, private toaster : ToastrService) {}

  shorten() {
    this.error = '';

    if (!this.longUrl.trim()) {
      this.error = 'Please enter a valid URL';
      return;
    }

    this.loading = true;

    this.urlService.shortenUrl(this.longUrl).subscribe({
      
      next: (res) => {
        console.log('res: ', res);
        this.shortUrl = res.shortUrl;
        console.log('shortUrl: ', this.shortUrl);
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Something went wrong. Try again.';
        this.loading = false;
      }
  });
  }

  copy() {
    navigator.clipboard.writeText(this.shortUrl);
    this.toaster.success('Short URL copied to clipboard!');
  }
}
