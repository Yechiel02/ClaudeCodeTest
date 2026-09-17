import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ConfirmDialogService } from './confirm-dialog/confirm-dialog.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular-confirm-dialog';
  result: 'yes' | 'no' | null = null;

  constructor(private readonly confirmDialog: ConfirmDialogService) {}

  openConfirmDialog(): void {
    this.confirmDialog
      .confirm({
        title: 'Delete item',
        message: 'Are you sure you want to delete this item? This action cannot be undone.'
      })
      .subscribe((confirmed) => {
        this.result = confirmed ? 'yes' : 'no';
      });
  }
}
