import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewVoterIdComponent } from './view-voter-id.component';

describe('ViewVoterIdComponent', () => {
  let component: ViewVoterIdComponent;
  let fixture: ComponentFixture<ViewVoterIdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewVoterIdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewVoterIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
