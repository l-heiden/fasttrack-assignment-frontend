import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Holidays } from '../services/holidays';
//import { CalendarComponent } from '../calendar/calendar';

@Component({
  selector: 'app-create-holiday-dialog',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-holiday-dialog.html',
  styleUrls: ['./create-holiday-dialog.css']
})
export class CreateHolidayDialogComponent {

  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  holidayLabel = '';
  startOfHoliday = new Date();
  endOfHoliday = new Date();

  

  constructor(private holidayService: Holidays) {}

  onCancel() {
    this.cancel.emit();
  }

  onSave() {
    const startDate = new Date(this.startOfHoliday);
    const endDate = new Date(this.endOfHoliday);

    //console.log(this.calendar.holidayId);

    this.save.emit({
      holidayLabel: this.holidayLabel,
      employeeId: 'klm012345',
      startOfHoliday: startDate,
      endOfHoliday: endDate,
      status: 'REQUESTED'
    });
  }
}
