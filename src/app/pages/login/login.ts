import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  objLogin:any={
    username: "" ,
    Password: ""
  }
  
 private mobileid = '9cb2fcb2de1c71e8';      
 private url = 'http://176.9.184.190/token';

  http = inject(HttpClient)
  router = inject(Router)
  constructor(){}
  
  OnLogin(){    
       const body = new HttpParams()
      .set('username', this.objLogin.username.trim())
      .set('Password', this.objLogin.Password.trim()) 
      .set('grant_type', 'password')
      .set('mobileid', this.mobileid);

       const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      'Accept': 'application/json'
    });


       this.http.post<any>(this.url, body.toString(), { headers, observe: 'response' })
      .subscribe({
        next: (r) => {
          const token = r.body?.access_token;
          localStorage.setItem("token" , token)
          this.router.navigateByUrl('layout')
        },
        error: (err: HttpErrorResponse) => {
          console.log('HTTP status:', err.status);
          console.log('Error body:', err.error);
          alert(err.error?.error_description || err.statusText || 'Login failed');
        }
      });
 
  }
}

