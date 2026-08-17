import { Component, OnInit, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trips';
import { AuthenticationService } from '../services/authentication.service';
@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrls: ['./trip-card.component.css']
})
export class TripCardComponent {

@Input('trip') trip: any;
constructor(private router: Router, private authenticationService: AuthenticationService) {}
ngOnInit(): void {
  
}
public editTrip(tripCode: Trip)  {
  localStorage.removeItem('tripCode');
localStorage.setItem('tripCode', tripCode.code);
this.router.navigate(['edit-trip']);
}

public isLoggedIn()
{
return this.authenticationService.isLoggedIn();

}
}