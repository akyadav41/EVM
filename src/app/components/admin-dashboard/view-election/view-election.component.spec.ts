import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewElectionComponent } from './view-election.component';

describe('ViewElectionComponent', () => {
  let component: ViewElectionComponent;
  let fixture: ComponentFixture<ViewElectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewElectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewElectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
