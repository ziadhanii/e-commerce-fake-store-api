import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  readonly userName = signal(localStorage.getItem('name') || '');
}
