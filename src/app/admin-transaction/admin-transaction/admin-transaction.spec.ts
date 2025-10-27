import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminTransaction } from './admin-transaction';

describe('AdminTransaction', () => {
  let component: AdminTransaction;
  let fixture: ComponentFixture<AdminTransaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminTransaction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminTransaction);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
