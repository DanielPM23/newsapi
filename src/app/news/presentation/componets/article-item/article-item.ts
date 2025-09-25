import { Input, OnInit } from '@angular/core';
import { Component } from '@angular/core';
//componentes de angular material
import {MatCardModule} from '@angular/material/card';
import {Article} from '../../../domain/model/article.model'
import {MatButton} from '@angular/material/button';



@Component({
  selector: 'app-article-item',
  imports: [
    MatCardModule,
    MatButton,
  ],
  templateUrl: './article-item.html',
  styleUrl: './article-item.css'
})

export class ArticleItem implements OnInit {


  @Input() article!: Article;

  ngOnInit(): void {

  }



}
