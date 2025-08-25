/*import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Saloon';
}*/

import { Component, OnInit } from '@angular/core';
import { StorageService } from './storage/storage.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false
})
export class AppComponent implements OnInit {
  title = 'Saloon';

  constructor(private storage: StorageService) {}

  ngOnInit(): void {
    // ✅ Fake user for learning/testing
    const fakeUser = {
      id: 1,
      name: 'Test Admin',
      email: 'admin@test.com',
      role: 'admin',
      token: 'fake-jwt-token'
    };

    // save to localStorage
    this.storage.saveUser(fakeUser);
    localStorage.setItem('token', fakeUser.token);
  }

}