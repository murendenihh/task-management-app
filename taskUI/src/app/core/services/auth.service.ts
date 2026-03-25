import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  //private apiUrl = 'https://localhost:44353/api/Auth';
  //docker container url
  private apiUrl = 'http://localhost:5000/api/Auth';
  //
  private refreshTokenKey = 'refresh_token';

  constructor(private http: HttpClient) { }

login(data:any) 
{
  //const body = { email, password };
  
  return this.http.post<any>(`${this.apiUrl}/login`, data); 
}

register(data:any)
{
 return this.http.post<any>(`${this.apiUrl}/register`, data);

}

// Method to save both access token and refresh token in local storage
saveTokens(token: string , refreshToken: string) 
{
  localStorage.setItem('token', token); 
  localStorage.setItem(this.refreshTokenKey, refreshToken);
}

getToken(): string | null 
{ 
  return localStorage.getItem('token'); 

}

isLoggedIn(): boolean 
{ 
  return this.getToken() !== null; 

} 

logout() 
{ 
  localStorage.removeItem('token'); 
  
}

 getUserEmail(): string | null {
    const token = this.getToken();
    if (!token) return null;

    const decoded: any = jwtDecode(token);
    return decoded.email || decoded.unique_name || null;
  }

  // Method to get the refresh token from local storage
  getRefreshToken() {
  return localStorage.getItem(this.refreshTokenKey);
}

// Method to call the refresh token endpoint and get a new access token
refreshToken() {
  return this.http.post<any>(
    `${this.apiUrl}/refresh`,
    { refreshToken: this.getRefreshToken() }
  );
}

}
