import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserProfile } from './user.service';

@Injectable({
  providedIn: 'root'
})
export class UserContextService {
  private userSubject = new BehaviorSubject<UserProfile | null>(this.getUserFromStorage());
  public user$: Observable<UserProfile | null> = this.userSubject.asObservable();

  constructor() {}

  private getUserFromStorage(): UserProfile | null {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  }

  setUser(user: UserProfile): void {
    localStorage.setItem('user', JSON.stringify(user));
    this.userSubject.next(user);
  }

  getUser(): UserProfile | null {
    return this.userSubject.value;
  }

  clearUser(): void {
    localStorage.removeItem('user');
    this.userSubject.next(null);
  }
}
