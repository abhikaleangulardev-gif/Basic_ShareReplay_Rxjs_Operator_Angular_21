import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Shared } from '../../service/shared';

@Component({
  selector: 'app-three',
  imports: [CommonModule],
  templateUrl: './three.html',
  styleUrl: './three.css',
})
export class Three implements OnInit {
  products: any[] = [];

  constructor(private sharedservice: Shared) { }

  ngOnInit(): void {
    // first example:- sharereplay and httpclient
    this.sharedservice.getProductList().subscribe((resp: any) => {
      console.log('Three component >>>>>', resp);
      this.products = resp.products;
    });

    // second example:- share and sharereplay
    this.sharedservice.onShare().subscribe((val:any)=> console.log('share through three component >>>',val));
  }
}
