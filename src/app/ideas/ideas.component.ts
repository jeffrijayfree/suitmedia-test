import { Component, OnInit, AfterViewInit, OnDestroy, inject, ViewChildren, QueryList, ElementRef, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component';
import { TransitionService } from '../transition.service';
import { Observable } from 'rxjs';
// import axios from 'axios';

@Component({
  selector: 'app-ideas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent
  ],
  templateUrl: './ideas.component.html',
  styleUrl: './ideas.component.css'
})
export class IdeasComponent implements OnInit, AfterViewInit, OnDestroy {
  pageSize: number = 10;
  pageNumber: number = 1;
  sort: string = "-published_at";

  @ViewChildren('slideFade')
  private transRefs?: QueryList<ElementRef>;

  constructor(private transitionService: TransitionService, private http: HttpClient) { }

  ngOnInit() {
    this.transitionService.createObserver();
    this.getPosts();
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

  // getPost() {
  //   const getPostAxios = async () => {
  //     try {
  //       const response = await axios({
  //         method: 'GET',
  //         url: 'https://suitmedia-backend.suitdev.com/api/ideas?page[number]=1&page[size]=10&append[]=small_image&append[]=medium_image&sort=-published_at'
  //       });
  //       console.log(response.data);
  //     }
  //     catch (err) {
  //       console.log(err);
  //     }
  //   }

  //   getPostAxios();
  // }

  public getPosts(): Observable<string[]> {
    return this.http.get<string[]>(`https://suitmedia-backend.suitdev.com/api/ideas?page[number]=1&page[size]=10&append[]=small_image&append[]=medium_image&sort=-published_at`)
  }
}
