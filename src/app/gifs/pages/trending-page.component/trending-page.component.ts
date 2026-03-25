import { AfterViewInit, Component, ElementRef, inject, viewChild } from '@angular/core';
import { GifService } from '../../services/gifs.service';
import { ScrollStateService } from 'src/app/shared/services/scroll-state.service';

@Component({
  selector: 'app-trending-page.component',
  templateUrl: './trending-page.component.html',
  styleUrl: './trending-page.component.css',
})


export default class TrendingPageComponent implements AfterViewInit{


  gifService = inject(GifService);
  scrollState = inject(ScrollStateService);

  //sirve para tomar informacion/referencia de un elemento html
  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv');


  ngAfterViewInit(): void {

   const scrollDiv = this.scrollDivRef()?.nativeElement;
   if (!scrollDiv) return;

   scrollDiv.scrollTop = this.scrollState.trendingScrollState();

  }




  onScroll(event :Event) {
    const scrollDiv = this.scrollDivRef()?.nativeElement;

    if (!scrollDiv) return;

    //el top que va quedando
    const scrollTop = scrollDiv.scrollTop;

    //el tamaño del viewpoint
    const clientHeight = scrollDiv.clientHeight;

    //es el maximo posible del scroll
    const scrollHeigth = scrollDiv.scrollHeight;

    const isAtBottom = scrollTop + clientHeight + 450 >= scrollHeigth;


    this.scrollState.trendingScrollState.set(scrollTop)


    if (isAtBottom) {
      this.gifService.loadTrendingGifs();
    }


  }
}
