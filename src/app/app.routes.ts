import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './product/product';
import { Cart } from './cart/cart';
import { Acc } from './acc/acc';
import { Checkout } from './checkout/checkout';
import { Payment } from './payment/payment';
import { ProductCategories } from './product-categories/product-categories';
import { Search } from './search/search';
import { Security } from './security/security';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'products/:id', component: Product},
    {path: 'cart', component: Cart},
    {path: 'acc', component: Acc},
    {path: 'checkout', component: Checkout},
    {path: 'payment', component: Payment},
    {path: 'product-categories', component: ProductCategories},
    {path: 'search', component: Search},
    {path: 'security', component: Security},
];

