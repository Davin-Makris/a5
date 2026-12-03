import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardTitle, IonCardHeader, IonCardContent, IonButton, 
  IonList, IonItem, IonInput, IonDatetime, IonDatetimeButton, IonModal, IonSelect,
  IonSelectOption} from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardTitle, 
    IonCardContent, IonCardHeader, IonButton, IonList, IonItem, IonInput, IonDatetime, 
      IonDatetimeButton, IonModal, IonSelect, IonSelectOption],
})
export class Tab2Page {
  constructor() {}
}
