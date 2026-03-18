import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { toast } from 'ngx-sonner'; // Direct import

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      
      // Check for 500 Server Error
      if (error.status === 500 && error.error) {
        handleServerError(error.error);
      }
      
      return throwError(() => error);
    })
  );
};

// Helper function (cleaner to keep logic outside the stream)
function handleServerError(error: any): void {
  const requestId = error.requestId ? `(ID: ${error.requestId})` : '';
  
  // Use 'toast' directly
  toast.error(`${error.message} ${requestId}`, {
    description: 'Server Error - It is on our side',
    duration: Infinity, // Equivalent to timeOut: 0 (Sticky)
    closeButton: true,  // Adds the little 'X' to close
    
    // Note: Sonner positioning is handled globally by <ngx-sonner-toaster>
    // but you can style specific toasts if needed.
    style: {
      background: '#fee2e2', // Optional: reddish background for severe errors
      color: '#991b1b',
      border: '1px solid #f87171'
    }
  });
}