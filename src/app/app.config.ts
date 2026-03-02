import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { apiErrorInterceptor } from './core/infrastructure/http/api-error-interceptor';
import { UsuarioRepository } from './auth/domain/repositories/usuario.repository';
import { AuthService } from './auth/infrastructure/services/auth-service';
import { ProductoRepository } from './producto/domain/repositories/producto.repository';
import { ProductService } from './producto/infrastructure/services/product-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([apiErrorInterceptor])),
    { provide: UsuarioRepository, useExisting: AuthService },
    { provide: ProductoRepository, useExisting: ProductService}
  ]
};
