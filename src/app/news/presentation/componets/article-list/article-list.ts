import { Component, OnInit, Input } from '@angular/core';
import {Article} from '../../../domain/model/article.model';
import {News} from '../../../infraestructure/news';
import {ArticleItem} from '../article-item/article-item';

@Component({
  selector: 'app-article-list',
  imports: [
    ArticleItem
  ],
  templateUrl: './article-list.html',
  styleUrl: './article-list.css'
})
export class ArticleList implements OnInit {

  @Input() articles!: Article[];

  constructor(private news:News) {

  }



  ngOnInit():void {
    this.news.getTopHeadlines().subscribe(articles=>this.articles=articles);

  }
}
