import { ChangeDetectorRef, Component, OnInit, Input, HostListener } from '@angular/core';
import { IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, 
  IonButton, IonButtons, IonToolbar, IonRow, IonCol} from '@ionic/angular';
import { Calendar, type CalendarData } from '../services/calendar';
import { DatePipe } from '@angular/common';

// High Level Flow:
// Create a date for all days surrounding the month (6 weeks * 7 days = 42 days)
// Request the calendar data from the calendar service
// Create a dict of day to events[]
// While rendering each day, check dict[day] for events and render each event in that calendar square

export interface CalendarBase {
    date: Date;
    day: number; // the day that shows, ex: 4, 19, 27
}

@Component({
  selector: 'app-calendar-view',
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.scss'],
  imports: [IonHeader, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, 
    IonButton, IonButtons, IonToolbar, IonCardHeader, IonCardContent, IonCardTitle, IonRow, IonCol,
    DatePipe],
})
export class CalendarViewComponent implements OnInit{
    weekdays: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    allDays: Date[] = [];
    rows:Date[][] = [[]]; // used to create the calendar in html
    // the current date
    currDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
    eventsByDay = new Map<string, CalendarData[]>(); // dict mapping day to list of of the calendar events
    @Input() selectedSymptom = 'All';
    
    constructor(
      private calendar: Calendar,
      private changeDetector: ChangeDetectorRef,
    ) {}


    async ngOnInit() {
      this.buildRows();

      await this.calendar.waitUntilReady();
      this.buildEventsByDay();
      this.changeDetector.markForCheck();
    }

    buildEventsByDay(): void {
        this.eventsByDay.clear();

        for (const event of this.calendar.getFullCalendarData()) {
            const key = event.date.toDateString();
            const events = this.eventsByDay.get(key) ?? [];

            events.push(event);
            this.eventsByDay.set(key, events);
        }
    }

    eventsForDay(date: Date): CalendarData[] {
        let todaysEvents = this.eventsByDay.get(date.toDateString()) ?? [];
        if (this.selectedSymptom === 'All'){
            return todaysEvents;
        }
        if (this.selectedSymptom === 'Appointments'){
            return todaysEvents.filter((event) => event.type == 'Appointment');
        }
        if (this.selectedSymptom != ''){
            return todaysEvents.filter( (event) => event.type === 'Symptom' && event.category === this.selectedSymptom, );
        }

        return [];
    }

    private buildRows(){
        this.allDays = [];
        this.rows = [];
        // set the allDays array
        for (var day of this.days){
            this.allDays.push(day.date);
        }

        // set the rows array
        let currentRow: Date[] = [];
        for (let i = 0; i < this.allDays.length; i++){
            if (i%7 == 0 && i!=0){
                this.rows.push(currentRow);
                currentRow = []
            }
            currentRow.push(this.allDays[i]);
        }
        this.rows.push(currentRow);
    }

    @HostListener('window:calendar-changed')
    refreshEvents(): void {
        this.buildEventsByDay();
        this.changeDetector.markForCheck();
    }

    // returns the month label ex: "March"
    get monthLabel(): string {
        return this.currDate.toLocaleDateString(undefined, {
        month: 'long',
        year: 'numeric',
        });
    }

    // shift the month by 1 or -1 - for nav buttons on the calendar
    shiftMonth(toShift: number) {
        this.currDate = new Date(
            this.currDate.getFullYear(),
            this.currDate.getMonth() + toShift,
            1
        );
        this.buildRows();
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

}

