import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { CalendarEvent, CalendarView } from 'angular-calendar';
import { Holidays } from '../services/holidays';
import { CreateHolidayDialogComponent } from '../create-holiday-dialog/create-holiday-dialog';

import "./calendar.css";

@Component({
  selector: 'app-calendar',
  styleUrls: ['./calendar.css'],
  standalone: true,
  imports: [
    CommonModule,
    CalendarModule,
    CreateHolidayDialogComponent
  ],
  providers: [
    {
      provide: DateAdapter,
      useFactory: adapterFactory
    }
  ],
  templateUrl: './calendar.html',
})
export class CalendarComponent implements OnInit {

  viewDate = new Date();
  view: CalendarView = CalendarView.Month;
  events: CalendarEvent[] = [];
  showCreateHoliday = false;
  employeeId = '';

  constructor(private holidayService: Holidays) {}

  ngOnInit(): void {
    this.loadHolidays();
  }

  //Getting employeeId by textbox
  onEmployeeIdChange(value: string) {
    this.employeeId = value;
    this.loadHolidays();
  }

  //Delete event when you click on it
  onEventClicked(event: CalendarEvent) {
    this.holidayService.deleteHoliday(event.meta.holidayId).subscribe(() => {
      this.loadHolidays();
    });
  }

  //Open create holiday dialog
  openCreateHolidayDialog() {
    this.showCreateHoliday = true;
  }

  //Close create holiday dialog
  closeCreateHolidayDialog() {
    this.showCreateHoliday = false;
  }

  //Create a holiday based on the form data
  saveHoliday(data: any) {
    data.employeeId = this.employeeId;
    this.holidayService.createHoliday(data).subscribe(() => {
      this.closeCreateHolidayDialog();
      this.loadHolidays();
    });
  }

  //function to switch the calendar from one month to another
  addMonths(date: Date, months: number): Date {
    const d = new Date(date);
    const month = d.getMonth() + months;

    d.setMonth(month);
    return d;
  }

  //Calculate amount of days between two different dates
  getDatesBetween(start: Date, end: Date): Date[] {
    const dates: Date[] = [];
    const current = new Date(start);

    while (current <= end) {
      dates.push(new Date(current)); 
      current.setDate(current.getDate() + 1);
    }

    return dates;
  }

  //Loading all holidays and make them visible in the calendar
  loadHolidays(): void {
    this.holidayService.getAllHolidays(this.employeeId).subscribe(holidays => {
      const holidayEvents: CalendarEvent[] = [];

      holidays.forEach(h => {
        const start = new Date(h.startOfHoliday);
        const end = new Date(h.endOfHoliday);

        const days = this.getDatesBetween(start, end);

        days.forEach(day => {
          holidayEvents.push({
            title: `${h.employeeId} holiday`,
            meta: h,
            start: day,
            color: { primary: '#1e90ff', secondary: '#D1E8FF' }
          });
        });
      });
      this.events = holidayEvents;
    });
  }
}