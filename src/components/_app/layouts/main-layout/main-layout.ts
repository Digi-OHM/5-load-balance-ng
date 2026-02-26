import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../../header/header';
import { WaitingPage } from '../../../waiting-page/waiting-page';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Header, WaitingPage],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout implements OnInit {
  onStart = signal<boolean>(true);

  ngOnInit(): void {
    setTimeout(() => {
      this.onStart.set(false);
    }, 2000); // 2 second
  }
}
