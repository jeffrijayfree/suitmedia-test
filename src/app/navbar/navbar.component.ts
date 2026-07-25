import { Component, OnInit, inject, Renderer2, RendererFactory2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  readonly pageName: string | null;
  private route = inject(ActivatedRoute);

  private _renderer: Renderer2;

  constructor(private _rendererFactory: RendererFactory2) {
    this.pageName = this.route.snapshot.paramMap.get('page');
    this._renderer = this._rendererFactory.createRenderer(null, null);
  }

  ngOnInit() {
    if (this.pageName)
      this._renderer.removeClass(document.getElementById(this.pageName), "opacity-0");
    else
      this._renderer.removeClass(document.getElementById("ideas"), "opacity-0");
  }
}