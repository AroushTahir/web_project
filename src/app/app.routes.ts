import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { ProductDetailComponent } from './product-detail-component/product-detail-component';
import { ProductsComponent } from './products-component/products-component';
import { authGuard } from './auth-guard';
export const routes: Routes = [
    { path: '', component: HomeComponent }, 
    { path: 'home', component: HomeComponent },
    { path: 'about', component: AboutComponent },
{ 
    path: 'products', 
    component: ProductsComponent,
    children: [
        { path: 'reviews', loadComponent: () => import('./product-reviews/product-reviews').then(c => c.ProductReviews) } 
    ]
},
    { path: 'products/:id', component: ProductDetailComponent },
        { 
    path: 'admin', 
    loadComponent: () => import('./admin/admin').then(c => c.Admin), 
    canActivate: [authGuard]
},
];
