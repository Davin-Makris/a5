import { Injectable, inject } from '@angular/core';

import { CalendarStorageService } from './calendar-storage-service';

export interface CalendarBase {
  date: Date;
}

export interface Appointment extends CalendarBase {
  type: 'Appointment';
  doctor: string;
}

export interface Symptom extends CalendarBase {
  type: 'Symptom';
  category: string;
  severity: number;
}

export type CalendarData = Appointment | Symptom;

type StoredCalendarData = (Omit<Appointment, 'date'> & { date: string }) | (Omit<Symptom, 'date'> & { date: string });

@Injectable({ providedIn: 'root' })
export class Calendar {
  private readonly storage = inject(CalendarStorageService); //set up local storage
  private readonly storageKey = 'calendar';

  data: CalendarData[] = [];
  private tempData: CalendarData[] = [];
  private mostRecentAppointment?:Appointment;
  private mostRecentSymptom?:Symptom;

  private readonly ready = this.load();

  private async load(): Promise<void> {
    try {
      const json = await this.storage.get(this.storageKey); //storage is saved as json strings

      if (!json) {
        return;
      }

      const storedData = JSON.parse(json) as StoredCalendarData[]; // rebuild the json objects

      this.data = storedData.map((item) => ({
        ...item,
        date: new Date(item.date),
      }));

      this.data.sort((first, second) => first.date.getTime() - second.date.getTime()); //sort back to being ordered
    } catch {
      this.data = [];
    }
  }

  private async save(): Promise<void> {
    await this.storage.set(this.storageKey, JSON.stringify(this.data)); //save to local storage
  }

  private insertSortedDate(newData: CalendarData): void {
    let low = 0;
    let high = this.data.length;
    const target = newData.date.getTime();

    while (low < high) { //binary search the data to find insert index
      const mid = (low + high) >>> 1;

      if (this.data[mid].date.getTime() < target) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }

    this.data.splice(low, 0, newData);
  }

  getSymptoms(): Symptom[] {
    return this.data.filter((element): element is Symptom => element.type === 'Symptom');
  }

  getAppointments(): Appointment[] {
    return this.data.filter((element): element is Appointment => element.type === 'Appointment');
  }

  getFullCalendarData(): CalendarData[] {
    return this.data;
  }

  async removeItem(itemToRemove: CalendarData): Promise<boolean> {
    await this.ready;
    const index = this.data.indexOf(itemToRemove);
        if (index !== -1) {
            this.data.splice(index, 1);
            await this.save();
            return true;
        }
        return false;
  }

  async addAppointment(date: Date, doctor: string): Promise<void> {
    await this.ready;
    let appt = this.createAppointment(date, doctor)
    this.insertSortedDate(appt);
    await this.save();

    this.mostRecentAppointment = appt;
  }

  async addSymptom(date: Date, category: string, severity: number): Promise<void> {
    await this.ready;
    let symptom = this.createSymptom(date, category, severity)
    this.insertSortedDate(symptom);
    await this.save();

    this.mostRecentSymptom = symptom;
  }

  private createAppointment(date: Date, doctor: string): Appointment {
    return { type: 'Appointment', date, doctor };
  }

  private createSymptom(date: Date, category: string, severity: number): Symptom {
    return { type: 'Symptom', date, category, severity };
  }

  public async clearData(){
    this.tempData = this.data;
    await this.storage.reset();
    this.data = [];
  }

  public async undoClear(){
    this.tempData.forEach(oldTempElement => {
        if (!this.data.some((dataObj) => dataObj === oldTempElement)){
            this.insertSortedDate(oldTempElement);
        }
    });
    this.save();
    window.dispatchEvent(new Event('calendar-changed'));
  }

  public async undoApptointment(){
    if (!this.mostRecentAppointment){
        return;
    }
    await this.removeItem(this.mostRecentAppointment);


  }

  public async undoSymptom(){
    if (!this.mostRecentSymptom){
        return;
    }
    await this.removeItem(this.mostRecentSymptom);

    this.mostRecentSymptom = undefined;
  }

  async waitUntilReady(): Promise<void> {
    await this.ready;
  }
}
