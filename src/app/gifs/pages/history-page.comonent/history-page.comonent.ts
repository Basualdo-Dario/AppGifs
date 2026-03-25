import { Component, computed, inject, signal } from '@angular/core';
import { GifService } from '../../services/gifs.service';
import { GifList } from "../../components/gif-list/gif-list";
import { ActivatedRoute } from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop'
import { map } from 'rxjs';
@Component({
  selector: 'app-history-page.comonent',
  imports: [GifList],
  templateUrl: './history-page.comonent.html',
  styleUrl: './history-page.comonent.css',
})
export default class HistoryPageComonent {

  gifService =inject(GifService);


  query = toSignal(
    inject(ActivatedRoute).params.pipe(
        map((params) => params['query'])));

  gifs = computed(()=>this.gifService.getHistoryGifs(this.query()));




}
