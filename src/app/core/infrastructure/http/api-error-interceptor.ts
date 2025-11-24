import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export interface ApiError {
  status: number;
  message: string;
  details?: unknown;
}

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse)) {
        return throwError(() => error);
      }
      const httpError = error as HttpErrorResponse;
      let message = 'Ha ocurrido un error inesperado';

      if (typeof httpError.error === 'string' && httpError.error.trim() !== '') {
        message = httpError.error;
      } else if (httpError.error?.message) {
        message = httpError.error.message;
      } else if (httpError.status === 0) {
        message = 'No se puede conectar con el servidor. Revisa tu conexión.';
      } else if (httpError.status >= 500) {
        message = 'El servidor ha encontrado un problema. Inténtalo más tarde.';
      } else if (httpError.status === 404) {
        message = 'Recurso no encontrado.';
      }

      const apiError: ApiError = {
        status: httpError.status,
        message,
        details: httpError.error,
      };
      return throwError(() => apiError);
    })
  );
};
