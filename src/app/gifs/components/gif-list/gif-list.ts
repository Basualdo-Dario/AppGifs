import { Component, input } from '@angular/core';
import { GifListItem } from "../gif-list-item/gif-list-item";
import { GiphyResponse } from '../../interfaces/giphy.interface';
import { Gif } from '../../interfaces/gifs.interface';


@Component({
  selector: 'app-gif-list',
  imports: [GifListItem],
  templateUrl: './gif-list.html',
  styleUrl: './gif-list.css',
})
export class GifList {

  gifs = input.required<Gif[]>();

 }
