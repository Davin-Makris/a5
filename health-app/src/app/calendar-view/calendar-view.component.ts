import { Component, OnInit } from '@angular/core';
import { IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, 
  IonButton, IonButtons, IonToolbar, IonRow, IonCol} from '@ionic/angular';

export interface CalendarBase {
    date: Date;
    day: number; // the day that shows, ex: 3, 12, 24
}

export interface Appointment extends CalendarBase{
    type: "Appointment";
    doctor: string;
}

export interface Symptom extends CalendarBase{
    type: "Symptom";
    category: string;
    severity: number;
}

export type CalendarData = Appointment | Symptom;

@Component({
  selector: 'app-calendar-view',
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.scss'],
  imports: [IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, 
    IonButton, IonButtons, IonToolbar, IonCardHeader, IonCardContent, IonCardTitle, IonRow, IonCol],
})
export class CalendarViewComponent implements OnInit{
    data:CalendarData[] = [];
    weekdays: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    allDays: number[] = [];
    rows:number[][] = [[]]; // used to create the calendar in html
    // the current date
    currDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

    ngOnInit() {
      // set the allDays array
      for (var day of this.days){
        this.allDays.push(day.date.getDate());
      }

      // set the rows array
      let currentRow: number[] = [];
      for (let i = 0; i < this.allDays.length; i++){
        if (i%7 == 0 && i!=0){
          this.rows.push(currentRow);
          currentRow = []
        }
        currentRow.push(this.allDays[i]);
     }
    }

    // orders the events from earliest date to the latest date
    // sorts the CalendarData array
    // called by addAppt and addSymptom
    private insertSortedDate(newData: CalendarData): void {
        let newDate = newData.date;
        let low = 0;
        let high = this.data.length;
        const target = newDate.getTime();

        while (low < high) { //binary search the data to find insert index
            const mid = (low + high) >>> 1;
            let date = this.data[mid].date;
            if (date.getTime() < target) {
                low = mid + 1;
            } else {
                high = mid;
            }
        }

        this.data.splice(low, 0, newData);
    }

    // -----GETTERS----
    getSymptoms() : Symptom[] {
        return this.data.filter((element): element is Symptom => element.type === "Symptom");
    }

    getAppointments() : Appointment[] {
        return this.data.filter((element): element is Appointment => element.type === "Appointment");
    }

    getFullCalendarData(): CalendarData[]{
        return this.data;
    }

    // returns the month label ex: "March"
    get monthLabel(): string {
    return this.currDate.toLocaleDateString(undefined, {
      month: 'long',
      year: 'numeric',
    });
  }

    // delete appt/symptom
    removeItem(itemToRemove: CalendarData): boolean {
        const index = this.data.indexOf(itemToRemove);
        if (index !== -1) {
            this.data.splice(index, 1);
            return true;
        }
        return false;
    }

    // add the objs to the list data 
    addAppointment(date:Date, doctor:string ) : void {
        let appointment:Appointment = this.createAppointment(date, doctor);
        this.insertSortedDate(appointment);
    }

    addSymptom(date:Date, category:string, severity:number){
        let symptom: Symptom = this.createSymptom(date, category, severity);
        this.insertSortedDate(symptom);
    }

    // make the interface objs
    private createAppointment(date:Date, doctor:string): Appointment{
        let appointment : Appointment ={type: "Appointment", date: date, day:date.getDate(), doctor: doctor};
        return appointment;
    }

    private createSymptom(date:Date, category:string, severity:number) : Symptom{
        date.setHours(23, 59); // set it to midnight so it gets sorted after appointments
        let symptom: Symptom = {type:"Symptom", date:date, day:date.getDate(), category:category, severity:severity};
        return symptom;
    }

    // shift the month by 1 or -1 - for nav buttons on the calendar
    shiftMonth(toShift: number) {
        this.currDate = new Date(
            this.currDate.getFullYear(),
            this.currDate.getMonth() + toShift,
            1
        );
    }

    // used to build the calendar in html
    // There are 42 cells of the grid (6 weeks x 7 days) that should cover one whole month
    get days(): CalendarBase[] {
        const year = this.currDate.getFullYear();
        const month = this.currDate.getMonth();

        // Start from the 1st, then go back to Sunday
        const firstOfMonth = new Date(year, month, 1);
        const gridStart = new Date(firstOfMonth);
        gridStart.setDate(1 - firstOfMonth.getDay());

        let toReturn = [];

        // make an array starting at the start date until the end of the calendar, regardless of the month
        // this will fill in all 42 days
        // Date objs are mutable so make a new one each time
        for(var i = 0; i < 42; i++){
            const d = new Date(gridStart);
            d.setDate(gridStart.getDate() + i);
            let toAdd: CalendarBase = {date:d, day:d.getDate()};
            toReturn.push(toAdd);
        }

        return toReturn;
    }

    showOnlySymptom(symptom:string): void{
        //Edit events so that it is only populated by symptom
    }

}

