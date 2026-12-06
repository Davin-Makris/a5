import { Component, ViewChild } from '@angular/core';
import { IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle,
        IonDatetime, IonButton
} from '@ionic/angular';

import { CalendarViewComponent } from '../calendar-view/calendar-view.component';
import { Calendar } from '../services/calendar';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonDatetime, 
    CalendarViewComponent, IonButton],
})
export class Tab1Page {
  constructor(private calendar:Calendar) {
    this.calendar = calendar;
  }

  @ViewChild(CalendarViewComponent)
  calendarView?: CalendarViewComponent;

  ionViewWillEnter(): void {
    this.calendarView?.refreshEvents();
  }

  clearAllData(){
    this.calendar.clearData();
  }
}
