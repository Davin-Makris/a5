import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, type OnInit } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonDatetime,
  IonDatetimeButton,
  IonHeader,
  IonInput,
  IonItem,
  IonList,
  IonModal,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { Doctor } from '../doctor';

interface DoctorData {
  Items: { State: string; Doctors: string[] }[];
}

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardTitle,
    IonCardContent,
    IonCardHeader,
    IonButton,
    IonList,
    IonItem,
    IonInput,
    IonDatetime,
    IonDatetimeButton,
    IonModal,
    IonSelect,
    IonSelectOption,
  ],
})
export class Tab2Page implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private allDoctors: Doctor[] = [];
  selectedState = 'N/A';
  filteredDoctors: Doctor[] = [];

  ngOnInit(): void {
    this.http.get<DoctorData>('assets/data/doctors.json').subscribe(({ Items }) => {
      this.allDoctors = Items.flatMap(({ State, Doctors }) => Doctors.map((name) => new Doctor(State, name)));

      this.filterByState(this.selectedState);
      this.changeDetector.markForCheck();
    });
  }

  filterByState(state: string | null | undefined): void {
    this.selectedState = state ?? 'N/A';

    if (this.selectedState === 'N/A') {
      this.filteredDoctors = this.allDoctors;
      return;
    }

    this.filteredDoctors = this.allDoctors.filter((doctor) => doctor.state === this.selectedState);
  }
}
