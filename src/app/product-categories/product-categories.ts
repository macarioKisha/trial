import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-product-categories',
  imports: [RouterOutlet,RouterModule,CommonModule],
  templateUrl: './product-categories.html',
  styleUrl: './product-categories.css'
})
export class ProductCategories {
  brands = [
  { id: 'ever Bilena', name: 'Ever Bilena', tagline: 'Proudly local, globally loved.' },
  { id: 'vice Cosmetics', name: 'Vice Cosmetics', tagline: 'Makeup for life.' },
  { id: 'maybelline', name: 'Maybelline', tagline: 'Make it happen.' },
  { id: 'grwm Cosmetics', name: 'GRWM Cosmetics', tagline: 'Beauty in your own terms' },
  { id: 'peripera', name: 'PeriPera', tagline: 'Makeup magic for the muse' },
  { id: 'shiseido', name: 'Shiseido', tagline: 'Modern Tradition. Thoughtful Technology. Timeless Beauty.' },
  { id: 'judydoll', name: 'Judydoll', tagline: 'Makeup Simplified Fun Amplified.' },
  { id: '4U2 Cosmetics', name: '4U2 Cosmetics', tagline: 'Makeup For Every Shade.' },
  { id: 'rom&nd', name: 'Rom&nd', tagline: 'Redefining Beauty — A Beauty Brand Built with You.' },
  { id: 'blk Cosmetics', name: 'BLK Cosmetics', tagline: 'Uncomplicated Beauty.' }
];

}
