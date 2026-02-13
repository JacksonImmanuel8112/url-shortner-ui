import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UrlService } from '../../core/services/url';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
})
export class Home {

  longUrl = '';
  shortUrl = '';
  loading = false;
  error = '';

  constructor(
    private urlService: UrlService,
    private toaster: ToastrService,
    private cdr: ChangeDetectorRef
  ) {}

 shorten() {
  const url = this.longUrl.trim();
  this.error = '';
  this.shortUrl = 'ss';

  if (!url) {
    this.error = 'Please enter a valid URL';
    return;
  }

  this.loading = true;

  this.urlService.shortenUrl(url).subscribe({
    next: (res) => {
      console.log('res: ', res.shortUrl);
    
        this.shortUrl = res?.shortUrl;
        this.loading = false;
         this.cdr.detectChanges();
    
      // this.toaster.success('URL shortened successfully!');
    },
    error: () => {
      queueMicrotask(() => {
        this.error = 'Something went wrong. Try again.';
        this.loading = false;
      });
    }
  });
}


  copy() {
    navigator.clipboard.writeText(this.shortUrl);
    // this.toaster.success('Short URL copied to clipboard!');
  }
}
