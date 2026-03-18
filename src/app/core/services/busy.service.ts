import { Injectable, inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class BusyService {
  private busyRequestCount = 0;
  private spinner = inject(NgxSpinnerService);

  busy() {
    this.busyRequestCount++;
    this.spinner.show(); // Always safe to show
  }

  idle() {
    this.busyRequestCount--;
    if (this.busyRequestCount <= 0) {
      this.busyRequestCount = 0;
      this.spinner.hide(); // Only hide if no requests are pending
    }
  }
}