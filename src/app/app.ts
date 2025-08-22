import { Component, OnInit, inject } from '@angular/core';
import { Header } from './components/header/header';
import { ContentComponent } from './components/content/content.component';
import { Footer } from './components/footer/footer';
import { UserContextService } from './services/user-context.service';
import { UserService } from './services/user.service';
import { TokenService } from './services/token.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, ContentComponent, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  title = 'Angular Course';

  private userContext = inject(UserContextService);
  private userService = inject(UserService);
  private tokenService = inject(TokenService);

  ngOnInit(): void {
    if (this.tokenService.getToken() && !this.userContext.getUser()) {
      this.userService.getProfile().subscribe({
        next: (user) => this.userContext.setUser(user),
        error: () => this.userContext.clearUser()
      });
    }
  }
}
