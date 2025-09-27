import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Products } from './components/products/products';
import { Profile } from './components/profile/profile';
import { Cart } from './components/cart/cart';
import { Address } from './components/address/address';
import { Navbar } from './components/navbar/navbar';
import { Addproduct } from './components/addproduct/addproduct';
import { Productdetails } from './components/productdetails/productdetails';
import { Home } from './components/home/home';
import { Notfound } from './components/notfound/notfound';
import { authGuard } from './guards/auth-guard';
import { authChildGuard } from './guards/auth-child-guard';
import { candeactivateGuard } from './guards/candeactivate-guard';
import { authMatchGuard } from './guards/auth-match-guard';

export const routes: Routes = [
    {path:"",component:Home,title:"homepage |project"},
    {path:"dashboard",component:Dashboard,title:"dashboard |projects"},
    {path:"products",component:Products,title:"products |project",children:[
        {path:"addproduct",component:Addproduct,title:"addproduct",canMatch:[authMatchGuard]},
        {path:"productdetail/:id",component:Productdetails}
    ],canActivateChild:[authChildGuard]},
    {path:"profile",component:Profile,title:"profile",canActivate:[authGuard],canDeactivate:[candeactivateGuard]},
    {path:"cart",component:Cart,title:"cart"},
    {path:"address",component:Address,title:"address"},
    {path:"navbar",component:Navbar},
    {path:"**",component:Notfound} //this is for the page which shows page not find
    

];
