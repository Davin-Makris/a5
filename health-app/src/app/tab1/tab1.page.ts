import { Component, ViewChild } from '@angular/core';
import { IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle,
        IonDatetime, IonButton, IonSelect, IonSelectOption, IonToast
} from '@ionic/angular';

import { CalendarViewComponent } from '../calendar-view/calendar-view.component';
import { Calendar } from '../services/calendar';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonDatetime, 
    CalendarViewComponent, IonButton, IonSelect, IonSelectOption, IonToast],
})
export class Tab1Page {
  constructor(private calendar:Calendar) {
    this.calendar = calendar;
  }
  selectedSymptom = 'All';

  public toastButtons = [
    {
      text: 'Cancel',
      role: 'cancel',
      handler: () => {
        this.cancelClearData();
      },
    }
  ];

  @ViewChild(CalendarViewComponent)
  calendarView?: CalendarViewComponent;

  dropdownOptions: Set<string> = new Set<string>();

  async ionViewWillEnter(){
    await this.calendar.waitUntilReady();

    this.calendarView?.refreshEvents();
    this.dropdownOptions.clear();

    for (const symptom of this.calendar.getSymptoms()) {
      this.dropdownOptions.add(symptom.category);
    }
  }

  async clearAllData(){
    await this.calendar.clearData();
    this.calendarView?.refreshEvents();
  }

  // for the cancel toast
  public cancelClearData(){
    this.calendar.undoClear();
    window.dispatchEvent(new Event('calendar-changed'));
  }
}
