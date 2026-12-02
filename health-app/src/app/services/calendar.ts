import { Service } from '@angular/core';

export interface CalendarData {
    date: Date;
    type: String;
}

export interface Appointment extends CalendarData{
    type: "Appointment";
    doctor: String;
}

export interface Symptom extends CalendarData{
    type: "Symptom";
    category: String;
    severity: Number;
}

@Service()
export class Calendar {
    data:CalendarData[] = [];

    private insertSortedDate(newData: CalendarData): void {
        let newDate = newData.date;
        let low = 0;
        let high = this.data.length;
        const target = newDate.getTime();

        while (low < high) { //binary search the data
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

    private createAppointment(date:Date, doctor:String): Appointment{
        let appointment : Appointment ={type: "Appointment", date: date, doctor: doctor};
        return appointment;
    }

    private createSymptom(date:Date, category:String, severity:Number) : Symptom{
        date.setHours(23, 59);
        let symptom: Symptom = {type:"Symptom", date:date, category:category, severity:severity};
        return symptom;
    }

    addAppointment(date:Date, doctor:String ) : void {
        let appointment:Appointment = this.createAppointment(date, doctor);
        this.insertSortedDate(appointment);
    }

    addSymptom(date:Date, category:String, severity:Number){
        let symptom: Symptom = this.createSymptom(date, category, severity);
        this.insertSortedDate(symptom);
    }

}
