import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateHolidayDialog } from './create-holiday-dialog';

describe('CreateHolidayDialog', () => {
  let component: CreateHolidayDialog;
  let fixture: ComponentFixture<CreateHolidayDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateHolidayDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateHolidayDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
