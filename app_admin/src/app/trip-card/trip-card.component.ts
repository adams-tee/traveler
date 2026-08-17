import { Component, OnInit, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trips';
import { AuthenticationService } from '../services/authentication.service';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrls: ['./trip-card.component.css']
})
export class TripCardComponent {

  @Input('trip') trip: Trip | any;
  constructor(
    private router: Router,
    private authenticationService: AuthenticationService,
    private tripDataService: TripDataService
  ) {}
ngOnInit(): void {
  
}
public editTrip(tripCode: Trip)  {
  localStorage.removeItem('tripCode');
localStorage.setItem('tripCode', tripCode.code);
this.router.navigate(['edit-trip']);
}

public deleteTrip(trip: Trip) {
  // Option A: call service directly
  this.tripDataService.deleteTrip(trip.code).subscribe(() => {
    // refresh or navigate
    window.location.reload();
  });

}

public isLoggedIn()
{
return this.authenticationService.isLoggedIn();

}
}