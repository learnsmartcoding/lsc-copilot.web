import { HttpInterceptorFn } from '@angular/common/http';
import { getOrCreateAnonUserId } from '../utils/anon-user';

export const userIdInterceptor: HttpInterceptorFn = (req, next) => {
  const userId = getOrCreateAnonUserId();
  const cloned = req.clone({
    setHeaders: {
      'X-User-Id': userId,
    },
  });
  return next(cloned);
};
