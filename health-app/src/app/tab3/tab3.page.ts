import { Component } from '@angular/core';
import { IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonItem,
  IonDatetime, IonDatetimeButton, IonButton, IonModal, IonInput, IonToast
} from '@ionic/angular';
import { Calendar } from '../services/calendar';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonItem,
    IonDatetime, IonDatetimeButton, IonButton, IonModal, IonInput, IonToast
  ],
})
export class Tab3Page {
  constructor(private calendar: Calendar) {}
  symptomDate: string = new Date().toISOString();

    public toastButtons = [
    {
      text: 'Cancel',
      role: 'cancel',
      handler: () => {
        this.cancelSaveSymptom();
      },
    }
  ];

  async LogSymptom(category: string, severity: number): Promise<void> {
    if (!category || !this.symptomDate || !severity || severity < 1 || severity > 10) {
      //error handling here
      return;
    }
    let date = new Date(this.symptomDate);

    await this.calendar.addSymptom(date, category, severity);
    console.log("Logged Symptom " + category + " with severity " + severity + " on date " + date.getDate());
  }

  // func for the cancel toast for symptoms
  public cancelSaveSymptom(){
    this.calendar.undoSymptom();
  }
}
