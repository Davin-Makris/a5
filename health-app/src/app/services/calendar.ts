import { Service } from '@angular/core';

export interface CalendarBase {
    date: Date;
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

@Service()
export class Calendar {
    data:CalendarData[] = [];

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

    getSymptoms() : Symptom[] {
        return this.data.filter((element): element is Symptom => element.type === "Symptom");
    }

    getAppointments() : Appointment[] {
        return this.data.filter((element): element is Appointment => element.type === "Appointment");
    }

    getFullCalendarData(): CalendarData[]{
        return this.data;
    }

    removeItem(itemToRemove: CalendarData): boolean {
        const index = this.data.indexOf(itemToRemove);
        if (index !== -1) {
            this.data.splice(index, 1);
            return true;
        }
        return false;
    }

    addAppointment(date:Date, doctor:string ) : void {
        let appointment:Appointment = this.createAppointment(date, doctor);
        this.insertSortedDate(appointment);
    }

    addSymptom(date:Date, category:string, severity:number){
        let symptom: Symptom = this.createSymptom(date, category, severity);
        this.insertSortedDate(symptom);
    }

    private createAppointment(date:Date, doctor:string): Appointment{
        let appointment : Appointment ={type: "Appointment", date: date, doctor: doctor};
        return appointment;
    }

    private createSymptom(date:Date, category:string, severity:number) : Symptom{
        date.setHours(23, 59); // set it to midnight so it gets sorted after appointments
        let symptom: Symptom = {type:"Symptom", date:date, category:category, severity:severity};
        return symptom;
    }

}
