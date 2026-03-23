import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Shared } from '../../service/shared';

@Component({
  selector: 'app-one',
  imports: [CommonModule],
  templateUrl: './one.html',
  styleUrl: './one.css',
})
export class One implements OnInit {
  products: any[] = [];

  constructor(private sharedservice: Shared) { }

  ngOnInit(): void { 
    // first example:- sharereplay and httpclient

    this.sharedservice.getProductList().subscribe((resp: any) => {
      console.log('One component >>>>>', resp);
      this.products = resp.products;
    });

    // second example:- share and sharereplay
    this.sharedservice.onShare().subscribe((val:any)=> console.log('share through one component >>>',val));
  }
}
