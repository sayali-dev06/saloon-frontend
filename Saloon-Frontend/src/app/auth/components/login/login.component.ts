import { Component } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminserviceService } from '../../../services/adminservice.service';
import { StorageService } from '../../../storage/storage.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  constructor(
    private adminservice: AdminserviceService,
    private router: Router,
    private storage: StorageService
  ) {}

  log() {
    const user = this.login.value;
    if (!user.username || !user.password) {
      alert("Please enter both email and password.");
      return;
    }

    this.adminservice.login(user).subscribe(
      (res: any) => {
        // Save user data and token
        this.storage.saveUser(res);
        localStorage.setItem('token', res.accessToken || res.token); // Use accessToken if available
        console.log("Login Success", res);
        alert("Login Success!");

        // Navigate to dashboard
        this.router.navigate(['/dashboard']);
      },
      (err: any) => {
        console.error("Login Failed", err.error?.message || err.message);
        alert("Login Failed: " + (err.error?.message || "Invalid credentials or server issue"));
      }
    );
  }
}