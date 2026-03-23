import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Shared } from '../../service/shared';

@Component({
  selector: 'app-two',
  imports: [CommonModule],
  templateUrl: './two.html',
  styleUrl: './two.css',
})
export class Two implements OnInit {
  products: any[] = [];

  constructor(private sharedservice: Shared) { }

  ngOnInit(): void {
    // first example:- sharereplay and httpclient
    this.sharedservice.getProductList().subscribe((resp: any) => {
      console.log('Two component >>>>>', resp);
      this.products = resp.products;
    });

    // second example:- share and sharereplay
    this.sharedservice.onShare().subscribe((val: any) => console.log('share through two component >>>', val));
  }
}
