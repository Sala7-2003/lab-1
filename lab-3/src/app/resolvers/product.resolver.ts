import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay } from 'rxjs';

export const productResolver: ResolveFn<any> = (route, state) => {
  const http = inject(HttpClient);
  return http.get('https://fakestoreapi.com/products').pipe(delay(1500));
};