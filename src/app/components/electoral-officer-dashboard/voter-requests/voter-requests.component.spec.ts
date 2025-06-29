import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoterRequestsComponent } from './voter-requests.component';

describe('VoterRequestsComponent', () => {
  let component: VoterRequestsComponent;
  let fixture: ComponentFixture<VoterRequestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VoterRequestsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoterRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
