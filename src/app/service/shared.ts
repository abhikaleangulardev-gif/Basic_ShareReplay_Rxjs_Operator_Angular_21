import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { interval, share, shareReplay, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Shared {
  private productList$: any;

  constructor(private http: HttpClient) { }

  getProductList() {
    if (!this.productList$) {
      this.productList$ = this.http.get('https://dummyjson.com/products').pipe(
        shareReplay(1)
      );
    }
    return this.productList$;
  }


  // share example:-
  source1$ = interval(1000).pipe(
    take(11),
    // share()              
    shareReplay(3)         // 8 , 9, 10 
  )

  onShare() {
    return this.source1$;
  }

}


//A.share():-

//1.interval (stream data):-
// share(): shares the execution among subscribers, but does NOT replay previous values to late subscribers,
// so late subscribers will only receive future values (miss old emitted values)

//2.Api (HttpClient):-
// share(): shares a single API execution among simultaneous subscribers,
// but does NOT replay the response, so late subscribers may trigger a new API call


// B.shareReplay():-

// 1. interval (stream data):-
// shareReplay(n): shares execution and caches the last n emitted values,
// so late subscribers receive the previous n values immediately and then continue with new values

// 2. Api (HttpClient):-
// shareReplay(1): caches the API response and shares it with all subscribers,
// so late subscribers get the stored response without triggering a new API call

// what is different between share and shareReplay
// what is different between shareReplay and signal