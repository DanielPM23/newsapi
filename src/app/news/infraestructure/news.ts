import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, map} from 'rxjs';
import {Article, NewsResponse} from '../domain/model/article.model';
import {environment}   from '../../../environments/environment';


const apiKey = environment.apiKey;

@Injectable({
  providedIn:'root'
})
export class News {
  constructor(private http: HttpClient) {

  }
  getTopHeadlines():Observable<Article[]> {
    return this.http.get<NewsResponse>(`https://newsapi.org/v2/everything?q=tesla&from=2025-09-01&sortBy=publishedAt`,{
      params:{
        apiKey:apiKey

      }
    }).pipe(
      map(({articles})=>articles),
    );
  }
}
