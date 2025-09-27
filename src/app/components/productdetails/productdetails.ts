import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productdetails',
  imports: [],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css'
})
export class Productdetails {

  productId:any;

  constructor(private activatedRoute:ActivatedRoute){

  }

  ngOnInit(){
    this.activatedRoute.params.subscribe({
      next:(value)=>{console.log(value["id"])
      this.productId=value["id"]
    }
    })
  }

}
