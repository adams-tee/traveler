import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripDataService } from '../services/trip-data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-delete-trip',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-trip.component.html',
  styleUrls: ['./delete-trip.component.css']
})
export class DeleteTripComponent {
  @Input() tripCode = '';

  constructor(private tripService: TripDataService, private router: Router) {}

  confirmDelete() {
    this.tripService.deleteTrip(this.tripCode).subscribe({
      next: () => {
        // navigate back or refresh
        this.router.navigateByUrl('/'); // or trigger refresh in parent
      },
      error: err => console.error('Delete failed', err)
    });
  }

  cancel() {
    // close modal or navigate back
    this.router.navigateByUrl('/');
  }
}