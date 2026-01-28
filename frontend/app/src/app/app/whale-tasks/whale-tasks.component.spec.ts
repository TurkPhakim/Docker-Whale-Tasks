import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhaleTasksComponent } from './whale-tasks.component';

describe('WhaleTasksComponent', () => {
  let component: WhaleTasksComponent;
  let fixture: ComponentFixture<WhaleTasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhaleTasksComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhaleTasksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
