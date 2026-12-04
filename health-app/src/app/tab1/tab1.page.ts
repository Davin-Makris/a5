import { Component } from '@angular/core';
import { IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle,
        IonDatetime
} from '@ionic/angular';

import { CalendarView } from '../calendar-view/calendar-view.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonDatetime, 
    CalendarView
  ],
})
export class Tab1Page {
  constructor() {}
}
