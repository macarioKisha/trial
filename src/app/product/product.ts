import { Component, OnInit, Input, OnChanges,SimpleChanges } from '@angular/core';
import { ActivatedRoute,RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [RouterModule,CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product implements OnInit,OnChanges{
  @Input() searchQuery: string='';
  brandName: string='';
  products: any[]=[];
  cart: any[]=[];

  constructor(private route:ActivatedRoute){}

      private allProducts: Record<string,any[]>={
        'ever Bilena':[
          { id: 1, name: "Lip & Cheek Stain", price: 150, description: "Multipurpose stain, natural flush, long-lasting." },
          { id: 2, name: "Matte Lipstick", price: 185, description: "Classic bullet lipstick, creamy matte, wide shade range." },
          { id: 3, name: "Pro Lipstick with Vitamin E", price: 200, description: "Classic bullet lipstick enriched with Vitamin E for hydration." },
          { id: 4, name: "Advance LTD Liquid Lipstick", price: 225, description: "Long-wearing liquid matte with comfortable feel." },
          { id: 5, name: "Advance Lip Define Matte Matic", price: 245, description: "Retractable slim matte lipstick for precise application." }
        ],
        'vice Cosmetics':[
          { id: 6, name: "Water Gel Lip & Cheek Tint", price: 195, description: "Lightweight gel tint, buildable natural look." },
          { id: 7, name: "Aura Lip & Cheek Tint", price: 195, description: "2-in-1 tint for lips & cheeks, lightweight formula." },
          { id: 8, name: "Little Ponies Lippie (Mini)", price: 195, description: "Collectible mini lipsticks in trendy shades." },
          { id: 9, name: "Good Vibes Matte Lipstick", price: 225, description: "Creamy bullet matte, smooth and non-drying." },
          { id: 10, name: "Phenomenal Matte Liquid Lipstick", price: 245, description: "Highly pigmented liquid matte, kiss-proof finish." }
        ],
        'maybelline':[
          { id: 11, name: "Baby Lips Lip Balm", price: 129, description: "Hydrating tinted balm, subtle shine, everyday use." },
          { id: 12, name: "Sensational Liquid Matte Tint", price: 299, description: "Affordable lightweight matte tint, comfy finish." },
          { id: 13, name: "Color Sensational Creamy Matte", price: 349, description: "Soft matte bullet, buttery smooth formula." },
          { id: 14, name: "SuperStay Matte Ink", price: 399, description: "Ultra long-wear liquid matte, lasts up to 16 hours." },
          { id: 15, name: "SuperStay Vinyl Ink", price: 429, description: "Glossy + transfer-proof shine, long-lasting formula." }
        ],
        'grwm Cosmetics':[
          { id: 16, name: "Lip Soothies", price: 349, description: "Hydrating tinted balm with glossy finish." },
          { id: 17, name: "Multi-Use Cream Tints", price: 379, description: "Versatile tint for lips & cheeks, buildable coverage." },
          { id: 18, name: "Milk Tint", price: 399, description: "Soft-focus blurred tint, natural K-beauty look." },
          { id: 19, name: "Radiance Tint", price: 449, description: "Multi-use creamy tint, blendable and smooth." },
          { id: 20, name: "Radiance Tint Vol. 2", price: 449, description: "Extended shades of their bestselling creamy tint." }
        ],
        'peripera':[
          { id: 21, name: "Ink Airy Velvet Tint", price: 380, description: "Lightweight mousse tint, blurred soft lips." },
          { id: 22, name: "Ink Velvet Tint", price: 380, description: "Rich payoff, smooth velvet matte finish." },
          { id: 23, name: "Ink The Gelato Lip Tint", price: 399, description: "Cooling tint with juicy, vibrant finish." },
          { id: 24, name: "Ink Mood Matte Tint", price: 420, description: "Smooth matte tint, muted trendy shades." },
          { id: 25, name: "Ink Glasting Lip Gloss", price: 420, description: "Glassy shine gloss with subtle tint." }
        ],
        'shiseido':[
          { id: 1, name: "ModernMatte Powder Lipstick", price: 1550, description: "Full coverage matte lipstick with a lightweight feel." },
          { id: 2, name: "VisionAiry Gel Lipstick", price: 1500, description: "Ultra-light gel lipstick with bold, lasting color." },
          { id: 3, name: "Colorgel Lip Balm", price: 1400, description: "Hydrating balm with a wash of sheer color." },
          { id: 4, name: "LipLiner InkDuo", price: 1350, description: "Primer + liner in one for long-lasting definition." },
          { id: 5, name: "Shimmer GelGloss", price: 1300, description: "Non-sticky gloss with reflective shimmer finish." }
        ],
        'judydoll':[
          { id: 1, name: "Airy Velvet Lip Mud", price: 420, description: "Cloud-like matte tint with airy lightweight texture." },
          { id: 2, name: "Crystal Jelly Lip Glaze", price: 390, description: "Glossy hydrating glaze with crystal shine." },
          { id: 3, name: "Velvet Matte Lip Cream", price: 410, description: "Highly pigmented, velvety soft matte cream." },
          { id: 4, name: "Sugar Glow Lip Tint", price: 399, description: "Moisturizing tint with syrupy glow finish." },
          { id: 5, name: "Mousse Lip Color", price: 430, description: "Whipped mousse lip tint with blurred effect." }
        ],
        '4U2 Cosmetics':[
          { id: 1, name: "Love Me Harder Lipstick", price: 320, description: "Best-selling matte lipstick in bold shades." },
          { id: 2, name: "You’re Mine Velvet Lip", price: 340, description: "Soft velvet matte finish with vivid payoff." },
          { id: 3, name: "Kiss Me Harder Tint", price: 299, description: "Long-lasting lightweight lip tint." },
          { id: 4, name: "Love Me More Cream", price: 350, description: "Creamy lipstick with satin finish." },
          { id: 5, name: "Touch My Lip Gloss", price: 310, description: "High-shine gloss with smooth hydration." }
        ],
        'rom&nd':[
          { id: 1, name: "Zero Velvet Tint", price: 420, description: "Lightweight velvet tint with soft blur finish." },
          { id: 2, name: "Zero Matte Lipstick", price: 450, description: "Classic matte lipstick with rich payoff." },
          { id: 3, name: "Juicy Lasting Tint", price: 430, description: "Glossy tint with syrupy shine and color." },
          { id: 4, name: "Blur Fudge Tint", price: 440, description: "Soft mousse tint with blurred edges effect." },
          { id: 5, name: "Glasting Water Tint", price: 420, description: "Water-based glossy tint with vibrant glow." }
        ],
        'blk Cosmetics':[
          { id: 1, name: "Intense Color Matte Lipstick", price: 379, description: "Smooth matte lipstick in wearable shades." },
          { id: 2, name: "Fresh Lip and Cheek Tint", price: 349, description: "Dual-purpose tint for lips and cheeks." },
          { id: 3, name: "Ever Matte Liquid Lipstick", price: 399, description: "Full-coverage liquid lipstick with staying power." },
          { id: 4, name: "All-Day Lip Butter", price: 359, description: "Moisturizing tinted lip balm with buttery texture." },
          { id: 5, name: "Universal Lip Gloss", price: 369, description: "Non-sticky gloss for everyday shine." }
        ]
      }
    ngOnInit(): void {
      this.brandName=this.route.snapshot.paramMap.get('id') || '';
      this.products = this.allProducts[this.brandName] || [];
    }
    addToCart(product:any){
      const qty=parseInt(prompt('Enter quantity for ${product.name};') || '0',10);
      if (qty >0){
        this.cart.push({ product, quantity: qty });
        alert(`${qty} × ${product.name} added to cart! 🛒`);
      }
    }
    checkout(product: any) {
      const qty = parseInt(prompt(`Enter quantity to checkout for ${product.name}:`) || '0', 10);
      if (qty > 0) {
        const total = product.price * qty;
        alert(`Checking out ${qty} × ${product.name}\nTotal: ₱${total} 💳`);
      }  
    }
    ngOnChanges(changes: SimpleChanges): void {
      if (changes['searchQuery']){
        this.filterProducts();
      }
    }

    filterProducts() {
    if (!this.searchQuery || this.searchQuery.trim() === '') {
      this.products = this.allProducts[this.brandName] || [];
    } else {
      const lowerSearch = this.searchQuery.toLowerCase();
      this.products = Object.values(this.allProducts)
        .flat()
        .filter(p => p.name.toLowerCase().includes(lowerSearch));
    }
  }
}