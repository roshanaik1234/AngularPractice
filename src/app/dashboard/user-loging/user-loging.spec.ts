import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserLoging } from './user-loging';

describe('UserLoging', () => {
  let component: UserLoging;
  let fixture: ComponentFixture<UserLoging>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserLoging],
    }).compileComponents();

    fixture = TestBed.createComponent(UserLoging);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
