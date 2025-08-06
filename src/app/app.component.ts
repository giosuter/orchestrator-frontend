import { Component, OnInit } from '@angular/core';
import { OrchestratorService } from './orchestrator.service';
import { CommonModule } from '@angular/common';
import { PingResponse } from './ping-response.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Orchestrator Front-End Test</h1>
    <button (click)="callPing()">Call /api/ping</button>
    <div *ngIf="response">
      <h2>Response:</h2>
      <ul>
        <li><b>Message:</b> {{ response.message }}</li>
        <li><b>Deployed at:</b> {{ response.deployedAt }}</li>
        <li><b>Called at:</b> {{ response.calledAt }}</li>
      </ul>
      <hr>
      <h3>Raw JSON:</h3>
      <pre>{{ response | json }}</pre>
    </div>
  `
})
export class AppComponent implements OnInit {
  response: PingResponse | null = null;

  constructor(private orchestrator: OrchestratorService) {}

  ngOnInit(): void {
    // Uncomment to auto-call on load:
    this.callPing();
  }

  callPing(): void {
    this.orchestrator.ping().subscribe({
      next: res => this.response = res,
      error: err => this.response = { message: 'Error', deployedAt: '', calledAt: JSON.stringify(err) }
    });
  }
}