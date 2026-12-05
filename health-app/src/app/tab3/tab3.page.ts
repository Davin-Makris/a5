import { Component } from '@angular/core';
import { IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonItem,
  IonDatetime, IonDatetimeButton, IonButton, IonModal, IonInput
} from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonItem,
    IonDatetime, IonDatetimeButton, IonButton, IonModal, IonInput
  ],
})
export class Tab3Page {
  constructor() {}
}
