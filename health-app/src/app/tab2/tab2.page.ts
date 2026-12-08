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
  IonToast
} from '@ionic/angular';

import { Calendar, Appointment } from '../services/calendar'

import { Doctor } from '../doctor';

interface DoctorData {
  Items: { State: string; Doctors: string[] }[];
}

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    IonHeader, IonTitle,
    IonContent, IonCard, IonCardTitle, IonCardContent, IonCardHeader, IonButton, IonList,
    IonItem, IonInput, IonDatetime, IonDatetimeButton, IonModal, IonSelect, IonSelectOption, IonToast
  ],
})
export class Tab2Page implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private allDoctors: Doctor[] = [];
  selectedState = 'N/A';
  appointmentDate = new Date().toISOString();
  filteredDoctors: Doctor[] = [];

    public toastButtons = [
    {
      text: 'Cancel',
      role: 'cancel',
      handler: () => {
        this.cancelSaveData();
      }
    }
  ];

  constructor(private calendar:Calendar) {}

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

  async makeAppointment(doctorName: string, toast: IonToast, modal?: IonModal): Promise<void> {
    const name = doctorName.trim();
    const date = new Date(this.appointmentDate);

    if (!name || Number.isNaN(date.getTime())) {
      //error checking goes here
      return;
    }

    await this.calendar.addAppointment(date, name);
    await modal?.dismiss();
    await toast.present();
    console.log("Saved Appointment with " + doctorName + " at " + date.toString())
  }

  async makeAppointmentGeneric(doctorName:string){
    //make modal
    //grab time from modal

    //makeAppointment(doctorName);
  }

  // cancel func for the toast
  public async cancelSaveData(): Promise<void> {
    await this.calendar.undoApptointment();
    window.dispatchEvent(new Event('calendar-changed'));
  }
}
