import {
  Injectable,
  signal
} from '@angular/core';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

import {
  Observable,
  tap
} from 'rxjs';

import { AuthUser } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl =
    'http://localhost:8080/api';

  private readonly currentUserSignal =
    signal<AuthUser | null>(
      this.loadStoredUser()
    );

  readonly currentUser =
    this.currentUserSignal.asReadonly();

  private credentials: string | null =
    sessionStorage.getItem(
      'clinicalPortalCredentials'
    );

  constructor(
    private readonly http: HttpClient
  ) {}


  login(
    username: string,
    password: string
  ): Observable<AuthUser> {

    const encodedCredentials =
      btoa(`${username}:${password}`);

    const headers = new HttpHeaders({
      Authorization:
        `Basic ${encodedCredentials}`
    });

    return this.http
      .get<AuthUser>(
        `${this.apiUrl}/auth/me`,
        { headers }
      )
      .pipe(

        tap(user => {

          this.credentials =
            encodedCredentials;

          this.currentUserSignal.set(user);

          sessionStorage.setItem(
            'clinicalPortalCredentials',
            encodedCredentials
          );

          sessionStorage.setItem(
            'clinicalPortalUser',
            JSON.stringify(user)
          );

        })

      );
  }


  logout(): void {

    this.credentials = null;

    this.currentUserSignal.set(null);

    sessionStorage.removeItem(
      'clinicalPortalCredentials'
    );

    sessionStorage.removeItem(
      'clinicalPortalUser'
    );
  }


  getAuthorizationHeader():
    string | null {

    if (!this.credentials) {
      return null;
    }

    return `Basic ${this.credentials}`;
  }


  isAuthenticated(): boolean {

    return (
      this.currentUserSignal() !== null &&
      this.credentials !== null
    );
  }


  private loadStoredUser():
    AuthUser | null {

    const storedUser =
      sessionStorage.getItem(
        'clinicalPortalUser'
      );

    if (!storedUser) {
      return null;
    }

    try {

      return JSON.parse(
        storedUser
      ) as AuthUser;

    } catch {

      sessionStorage.removeItem(
        'clinicalPortalUser'
      );

      sessionStorage.removeItem(
        'clinicalPortalCredentials'
      );

      return null;
    }
  }
}