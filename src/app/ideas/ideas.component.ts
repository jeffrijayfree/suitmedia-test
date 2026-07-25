import { Component, OnInit, AfterViewInit, OnDestroy, inject, ViewChildren, QueryList, ElementRef, Renderer2, RendererFactory2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component';
import { TransitionService } from '../transition.service';
import { firstValueFrom } from 'rxjs';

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
  items: string[] = Array(this.pageSize);
  total: number = 100;
  maxPage: number = this.total / this.pageSize;
  pages: number[] = [1, 2, 3, 4, 5];

  @ViewChildren('slideFade')
  private transRefs?: QueryList<ElementRef>;

  private _renderer: Renderer2;

  constructor(
    private transitionService: TransitionService,
    private http: HttpClient,
    private _rendererFactory: RendererFactory2
  ) {
    let storageItem = sessionStorage.getItem("pageSize");
    if (storageItem) {
      this.pageSize = parseInt(storageItem);
    }  else {
      sessionStorage.setItem("pageSize", String(this.pageSize));
    }
    storageItem = sessionStorage.getItem("pageNumber");
    if (storageItem) {
      this.pageNumber = parseInt(storageItem);
    } else {
      sessionStorage.setItem("pageNumber", String(this.pageNumber));
    }
    storageItem = sessionStorage.getItem("sort");
    if (storageItem) {
      this.sort = storageItem;
    } else {
      sessionStorage.setItem("sort", String(this.sort));
    }
    storageItem = sessionStorage.getItem("maxPage");
    if (storageItem) {
      this.maxPage = parseInt(storageItem);
    } else {
      sessionStorage.setItem("maxPage", String(this.maxPage));
    }
    this._renderer = this._rendererFactory.createRenderer(null, null);
  }

  ngOnInit() {
    // try {
    //   const response = await this.getPosts(this.pageNumber, this.pageSize, this.sort);
    //   this.items = response?.data;
    //   this.maxPage = response?.meta.last_page;
    //   this.total = response?.meta.total;
    // } catch (error) {
    //   console.error('Error fetching data:', error);
    // }
    if (this.pageNumber < 3) {
      this.pages = Array(Math.min(5, this.maxPage)).fill(0).map((_, i) => i + 1);
    } else if (this.pageNumber > this.maxPage - 2) {
      this.pages = Array(Math.min(5, this.maxPage)).fill(0).map((_, i) => this.maxPage - (4 - i));
    } else {
      this.pages = Array(Math.min(5, this.maxPage)).fill(0).map((_, i) => this.pageNumber + i - 2);
    }
    this.transitionService.createObserver();
    if (this.pageNumber < 2) {
      this._renderer.setAttribute(document.getElementById("prevBtn"), "disabled", "true");
      this._renderer.setAttribute(document.getElementById("frstBtn"), "disabled", "true");
      this._renderer.addClass(document.getElementById("prevBtn"), "text-gray-400");
      this._renderer.addClass(document.getElementById("frstBtn"), "text-gray-400");
      this._renderer.addClass(document.getElementById("prevBtn"), "hover:cursor-not-allowed");
      this._renderer.addClass(document.getElementById("frstBtn"), "hover:cursor-not-allowed");
    }
    if (this.pageNumber > this.maxPage - 1) {
      this._renderer.setAttribute(document.getElementById("nextBtn"), "disabled", "true");
      this._renderer.setAttribute(document.getElementById("lastBtn"), "disabled", "true");
      this._renderer.addClass(document.getElementById("nextBtn"), "text-gray-400");
      this._renderer.addClass(document.getElementById("lastBtn"), "text-gray-400");
      this._renderer.addClass(document.getElementById("nextBtn"), "hover:cursor-not-allowed");
      this._renderer.addClass(document.getElementById("lastBtn"), "hover:cursor-not-allowed");
    }
  }

  ngAfterViewInit() {
    if(this.transRefs === undefined) {
      console.error("Transition element reference list is undefined!");
      return;
    }
    this.transitionService.startObserving(this.transRefs);
    this._renderer.addClass(document.getElementById(`pageNo${this.pageNumber}`), "active-page");
  }

  ngOnDestroy() {
    this.transitionService.stopObserving();
  }

  getPosts(pageNumber: number, pageSize: number, sort: string) {
    return this.http.get<any>(`https://suitmedia-backend.suitdev.com/api/ideas?page[number]=${pageNumber}&page[size]=${pageSize}&append[]=small_image&append[]=medium_image&sort=${sort}`)
    .toPromise();
  }

  onChange() {
    this.maxPage = 100 / this.pageSize;
    this.pageNumber = 1;
    sessionStorage.setItem("maxPage", String(this.maxPage));
    sessionStorage.setItem("pageNumber", String(this.pageNumber));
    sessionStorage.setItem("pageSize", String(this.pageSize));
    sessionStorage.setItem("sort", this.sort);
    location.reload();
  }

  prevPage() {
    if (this.pageNumber > 1) {
      sessionStorage.setItem("pageNumber", String(this.pageNumber - 1));
    }
    location.reload();
  }

  nextPage() {
    if (this.pageNumber < this.maxPage) {
      sessionStorage.setItem("pageNumber", String(this.pageNumber + 1));
    }
    location.reload();
  }

  frstPage() {
    sessionStorage.setItem("pageNumber", "1");
    location.reload();
  }

  lastPage() {
    sessionStorage.setItem("pageNumber", String(this.maxPage));
    location.reload();
  }

  changePage(pageNumber: number) {
    sessionStorage.setItem("pageNumber", String(pageNumber));
    location.reload();
  }
}
