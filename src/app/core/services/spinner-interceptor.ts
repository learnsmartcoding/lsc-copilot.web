import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { BusyService } from './busy.service'; // Import your new service

export const spinnerInterceptor: HttpInterceptorFn = (req, next) => {
  const busyService = inject(BusyService);

  // Optional: Skip spinner for specific background calls
  // if (req.headers.has('X-Skip-Spinner')) {
  //    return next(req);
  // }

  busyService.busy(); // Increment count

  return next(req).pipe(
    finalize(() => {
      busyService.idle(); // Decrement count
    })
  );
};