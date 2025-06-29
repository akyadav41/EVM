import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewVoterRequestComponent } from './view-voter-request.component';

describe('ViewVoterRequestComponent', () => {
  let component: ViewVoterRequestComponent;
  let fixture: ComponentFixture<ViewVoterRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewVoterRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewVoterRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
