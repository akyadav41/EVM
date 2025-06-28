import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddVoterRequestComponent } from './add-voter-request.component';

describe('AddVoterRequestComponent', () => {
  let component: AddVoterRequestComponent;
  let fixture: ComponentFixture<AddVoterRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddVoterRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddVoterRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
