import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  obj:any
  isSaved:boolean=false;
  constructor(private activateRoute:ActivatedRoute){

  }

  ngOnInit(){
    this.activateRoute.queryParams.subscribe({
      next:(value)=>{console.log(value)
        this.obj=value;
      }
    })
  }

  toggleSave(){
    this.isSaved=!this.isSaved;
  }

  canDeactivate(){
    return this.isSaved;
  }

}
