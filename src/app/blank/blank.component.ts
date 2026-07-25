import { Component, OnInit, AfterViewInit, OnDestroy, inject, ViewChildren, QueryList, ElementRef, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { TransitionService } from '../transition.service';

@Component({
  selector: 'app-blank',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent
  ],
  templateUrl: './blank.component.html',
  styleUrl: './blank.component.css'
})
export class BlankComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChildren('slideFade')
  private transRefs?: QueryList<ElementRef>;

  constructor(private transitionService: TransitionService) { }

  ngOnInit() {
    this.transitionService.createObserver();
  }

  ngAfterViewInit() {
    if(this.transRefs === undefined) {
      console.error("Transition element reference list is undefined!");
      return;
    }
    this.transitionService.startObserving(this.transRefs);
  }

  ngOnDestroy() {
    this.transitionService.stopObserving();
  }
}