import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductService } from '../service/product.service';
import { Product } from '../model/product';
import { PriceFormatService } from '../service/price-format.service';
import { CartService } from '../service/cart.service';
import { AuthService } from '../service/auth.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-main-body',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section with Coffee Bean Background -->
    <section class="hero-landing" [style.background-image]="'url(assets/background.jpg)'">
      <div class="hero-background-overlay"></div>
      <div class="hero-container">
        <div class="hero-content-wrapper">
          <!-- Left Side: Content -->
          <div class="hero-left">
            <h1 class="hero-title-main">
              <span class="title-lower">kapehan</span>
              <span class="title-upper">SA GEDLI</span>
            </h1>
            <p class="hero-subtitle">An online coffee store</p>
            <p class="hero-description">
              Explore what Kapehan sa Gedli has to bring and order yourself a customized coffee right to your doorstep without any worry. Every order you make is roasted and shipped the same day.
            </p>
            <div class="hero-buttons">
              <button class="btn-browse" routerLink="/product">Browse now</button>
              <button *ngIf="!(isAuthenticated$ | async)" class="btn-login" routerLink="/login">Log in/Sign up</button>
              <button *ngIf="isAuthenticated$ | async" class="btn-logout" (click)="onLogout()">Logout</button>
            </div>
            <div class="hero-stats">
              <div class="stat-item">
                <span class="stat-label">Our Customers</span>
                <span class="stat-value">+1000</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-label">Total Deliveries</span>
                <span class="stat-value">+12 750</span>
              </div>
            </div>
          </div>
          
          <!-- Right Side: Coffee Cup Image with Carousel -->
          <div class="hero-right">
            <div class="coffee-cup-container">
              <button class="carousel-arrow left" (click)="prevImage(); onManualNavigation()">‹</button>
              <div class="coffee-cup-wrapper">
                <img [src]="heroImages[currentImageIndex]" 
                     [alt]="'Coffee ' + (currentImageIndex + 1)" 
                     class="coffee-cup-image"
                     (error)="handleImageError($event)">
              </div>
              <button class="carousel-arrow right" (click)="nextImage(); onManualNavigation()">›</button>
            </div>
            <!-- Carousel Indicators -->
            <div class="carousel-indicators">
              <span 
                *ngFor="let image of heroImages; let i = index" 
                class="indicator" 
                [class.active]="i === currentImageIndex"
                (click)="goToSlide(i)">
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Top Categories Section -->
    <section class="top-categories">
      <div class="container">
        <h2 class="section-title">TOP CATEGORIES</h2>
        <div class="categories-grid">
          <div class="category-card" [style.background-image]="'url(assets/products/coffee_category.jpg)'" routerLink="/product" [queryParams]="{category: 'Coffee'}">
            <div class="category-overlay">
              <h3>COFFEE</h3>
            </div>
          </div>
          <div class="category-card" [style.background-image]="'url(assets/products/pastry_category.jpg)'" routerLink="/product" [queryParams]="{category: 'Pastries'}">
            <div class="category-overlay">
              <h3>PASTRIES</h3>
            </div>
          </div>
        </div>
        <div class="view-all-container">
          <button class="btn-view-all" routerLink="/product">VIEW ALL PRODUCTS</button>
        </div>
      </div>
    </section>

  `,
  styles: [`
    /* Hero Landing Section with Coffee Bean Background */
    .hero-landing {
      position: relative;
      min-height: 90vh;
      display: flex;
      align-items: center;
      overflow: hidden;
    }

    .hero-landing {
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }

    .hero-background-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(85, 59, 42, 0.5) 0%, rgba(111, 78, 55, 0.4) 100%);
      filter: brightness(0.7);
      z-index: 1;
    }

    .hero-container {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
      padding: 80px 40px;
    }

    .hero-content-wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    /* Left Side: Content */
    .hero-left {
      color: var(--color-white);
    }

    .hero-title-main {
      font-size: 4.5rem;
      font-weight: 700;
      margin: 0 0 10px 0;
      line-height: 1;
      font-family: 'Fjalla One', sans-serif;
    }

    .title-lower {
      text-transform: lowercase;
      color: var(--color-white);
      display: block;
    }

    .title-upper {
      text-transform: uppercase;
      color: var(--color-white);
      display: block;
    }

    .hero-subtitle {
      font-size: 1.3rem;
      color: var(--color-white);
      margin: 0 0 25px 0;
      opacity: 0.9;
      font-weight: 400;
    }

    .hero-description {
      font-size: 1rem;
      line-height: 1.7;
      color: var(--color-white);
      margin: 0 0 35px 0;
      max-width: 550px;
      opacity: 0.95;
    }

    .hero-buttons {
      display: flex;
      gap: 20px;
      margin-bottom: 50px;
      flex-wrap: wrap;
    }

    .btn-browse {
      background: linear-gradient(135deg, var(--color-primary-700) 0%, var(--color-primary) 100%);
      color: var(--color-white);
      border: none;
      padding: 16px 32px;
      border-radius: 50px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(111, 78, 55, 0.4);
      text-decoration: none;
      display: inline-block;
    }

    .btn-browse:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(111, 78, 55, 0.5);
    }

    .btn-login {
      background: transparent;
      color: var(--color-white);
      border: 2px solid var(--color-white);
      padding: 16px 32px;
      border-radius: 50px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }

    .btn-login:hover {
      background: rgba(255, 255, 255, 0.1);
      transform: translateY(-2px);
    }

    .btn-logout {
      background: transparent;
      color: var(--color-white);
      border: 2px solid var(--color-white);
      padding: 16px 32px;
      border-radius: 50px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }

    .btn-logout:hover {
      background: rgba(255, 255, 255, 0.1);
      transform: translateY(-2px);
    }

    .hero-stats {
      display: flex;
      gap: 30px;
      align-items: center;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
    }

    .stat-label {
      font-size: 0.9rem;
      color: var(--color-white);
      opacity: 0.8;
      margin-bottom: 5px;
    }

    .stat-value {
      font-size: 1.8rem;
      font-weight: 700;
      color: var(--color-white);
    }

    .stat-divider {
      width: 1px;
      height: 50px;
      background: rgba(255, 255, 255, 0.3);
    }

    /* Right Side: Coffee Cup */
    .hero-right {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .coffee-cup-container {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 500px;
    }

    .coffee-cup-wrapper {
      position: relative;
      z-index: 2;
    }

    .coffee-cup-image {
      width: 100%;
      max-width: 400px;
      height: auto;
      object-fit: contain;
      filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3));
    }

    .carousel-arrow {
      position: absolute;
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      border: 2px solid rgba(255, 255, 255, 0.3);
      color: var(--color-white);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      font-size: 2rem;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 3;
    }

    .carousel-arrow.left {
      left: -25px;
    }

    .carousel-arrow.right {
      right: -25px;
    }

    .carousel-arrow:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: scale(1.1);
    }

    .carousel-indicators {
      display: flex;
      gap: 10px;
      margin-top: 30px;
    }

    .indicator {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.4);
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .indicator.active {
      background: var(--color-white);
      transform: scale(1.2);
    }

    .btn {
      margin: 0;
      box-sizing: border-box;
      padding: 1rem 2rem;
      border: 2px solid transparent;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
      text-decoration: none;
      display: inline-block;
      text-align: center;
      position: relative;
      overflow: hidden;
      box-shadow: 0 4px 15px #0003;
    }

    .btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
      transition: left 0.6s ease;
    }

    .btn-primary {
      background: var(--color-accent-light);
      color: var(--color-text);
    }

    .btn-primary:hover {
      background: var(--color-accent-light);
      transform: translateY(-3px);
      border-color: rgba(200, 168, 130, 0.3);
      box-shadow: 0 8px 25px rgba(111, 78, 55, 0.3);
    }

    .btn-primary:hover::before {
      left: 100%;
    }

    .btn-primary:active {
      transform: translateY(-1px);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }

    .btn-primary:focus {
      outline: none;
      border-color: rgba(255, 255, 255, 0.5);
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
    }

    /* Top Categories Section */
    .top-categories {
      background: var(--color-bg-soft);
      padding: 4rem 0;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 400;
      font-family: 'Fjalla One', sans-serif;
      color: var(--color-primary);
      text-align: left;
      margin-bottom: 2rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      text-shadow: 2px 2px 6px rgba(111, 78, 55, 0.15);
      padding-bottom: 1rem;
      border-bottom: 3px solid rgba(200, 168, 130, 0.3);
    }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
    }

    .category-card {
      font-family: Arial,sans-serif;
      line-height: 1.6;
      color: var(--color-text);
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      position: relative;
      height: 450px;
      border-radius: 32px;
      overflow: hidden;
      cursor: pointer;
      box-shadow: 0 10px 30px rgba(111, 78, 55, 0.2), 0 4px 12px rgba(111, 78, 55, 0.1);
      transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
      border: 4px solid rgba(200, 168, 130, 0.2);
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      filter: sepia(0.3) saturate(0.9) brightness(0.85) contrast(1.1);
    }

    .category-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(111, 78, 55, 0.15) 0%, rgba(85, 59, 42, 0.1) 100%);
      z-index: 1;
      pointer-events: none;
    }


    .category-card:hover {
      transform: translateY(-15px) scale(1.03);
      box-shadow: 0 20px 50px rgba(111, 78, 55, 0.35), 0 8px 20px rgba(111, 78, 55, 0.2);
      border-color: rgba(200, 168, 130, 0.5);
    }

    .category-overlay {
      font-family: Arial,sans-serif;
      line-height: 1.6;
      color: var(--color-text);
      cursor: pointer;
      margin: 0;
      box-sizing: border-box;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.3), transparent);
      padding: 2.5rem 2rem 2rem;
      display: flex;
      align-items: flex-end;
      height: 100%;
      backdrop-filter: blur(0.5px);
      z-index: 2;
    }

    .category-overlay h3 {
      color: #ffffff;
      font-size: 2.2rem;
      font-weight: 400;
      font-family: 'Fjalla One', sans-serif;
      text-transform: uppercase;
      letter-spacing: 3px;
      margin: 0;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
      position: relative;
    }

    .category-overlay h3::after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 0;
      width: 60px;
      height: 3px;
      background: #ffffff;
      border-radius: 2px;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .view-all-container {
      text-align: center;
      margin-top: 3rem;
    }

    .btn-view-all {
      margin: 0;
      box-sizing: border-box;
      background: var(--color-accent-light);
      color: var(--color-text);
      padding: 1.5rem 4rem;
      border: 2px solid transparent;
      border-radius: 8px;
      font-weight: 700;
      font-size: 1.2rem;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
      text-transform: uppercase;
      letter-spacing: 2px;
      box-shadow: 0 4px 15px #0003;
      position: relative;
      overflow: hidden;
      text-decoration: none;
      display: inline-block;
      text-align: center;
    }

    .btn-view-all::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: left 0.5s;
    }

    .btn-view-all:hover::before {
      left: 100%;
    }

    .btn-view-all:hover {
      background: var(--color-accent-light);
      color: var(--color-text);
      border-color: rgba(200, 168, 130, 0.3);
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(111, 78, 55, 0.3);
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .hero-content-wrapper {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .hero-title-main {
        font-size: 3.5rem;
      }

      .coffee-cup-container {
        max-width: 350px;
      }

      .categories-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .hero-landing {
        min-height: auto;
        padding: 40px 0;
      }

      .hero-container {
        padding: 40px 20px;
      }

      .hero-title-main {
        font-size: 2.8rem;
        font-family: 'Fjalla One', sans-serif;
      }

      .hero-subtitle {
        font-size: 1.1rem;
      }

      .hero-description {
        font-size: 0.95rem;
      }
      
      .hero-buttons {
        flex-direction: column;
        width: 100%;
      }

      .btn-browse, .btn-login {
        width: 100%;
      }

      .hero-stats {
        flex-direction: column;
        gap: 20px;
        align-items: flex-start;
      }

      .stat-divider {
        display: none;
      }

      .coffee-cup-container {
        max-width: 280px;
      }

      .carousel-arrow.left {
        left: -15px;
      }

      .carousel-arrow.right {
        right: -15px;
      }

      .categories-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .category-card {
        height: 350px;
      }

      .section-title {
        font-size: 2rem;
        text-align: center;
        font-family: 'Fjalla One', sans-serif;
      }
      
      .category-overlay h3 {
        font-family: 'Fjalla One', sans-serif;
      }
    }

    @media (max-width: 480px) {
      .hero-title-main {
        font-size: 2.2rem;
      }

      .hero-subtitle {
        font-size: 1rem;
      }

      .hero-description {
        font-size: 0.9rem;
      }

      .coffee-cup-container {
        max-width: 250px;
      }

      .carousel-arrow {
        width: 40px;
        height: 40px;
        font-size: 1.5rem;
      }
    }
  `]
})
export class MainBodyComponent implements OnInit, OnDestroy {
  currentImageIndex = 0;
  carouselInterval: any;
  autoSlideInterval = 8000; // 8 seconds between slides
  heroImages = [
    'assets/products/black_table.jpg',
    'assets/products/predator_black.jpg',
    'assets/products/raptor.jpg',
    'assets/products/predator_revo.jpg',
    'assets/products/grey.jpg'
  ];

  isAuthenticated$: Observable<boolean>;

  constructor(
    private productService: ProductService,
    public priceFormatService: PriceFormatService,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {
    // Create observable that checks authentication status
    this.isAuthenticated$ = this.authService.currentUser$.pipe(
      map(() => this.authService.isAuthenticated())
    );
  }

  ngOnInit() {
    this.startAutoSlide();
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/home']);
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  startAutoSlide() {
    this.carouselInterval = setInterval(() => {
      this.nextImage();
    }, this.autoSlideInterval);
  }

  stopAutoSlide() {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
    }
  }

  nextImage() {
    this.currentImageIndex = (this.currentImageIndex + 1) % this.heroImages.length;
  }

  prevImage() {
    this.currentImageIndex = this.currentImageIndex === 0 ? this.heroImages.length - 1 : this.currentImageIndex - 1;
  }

  goToSlide(index: number) {
    this.currentImageIndex = index;
    this.stopAutoSlide();
    setTimeout(() => this.startAutoSlide(), 2000); // Resume auto-slide after 2 seconds
  }

  onManualNavigation() {
    this.stopAutoSlide();
    setTimeout(() => this.startAutoSlide(), 3000); // Resume auto-slide after 3 seconds
  }

  handleImageError(event: any): void {
    console.warn('Image failed to load:', event.target.src);
    event.target.src = 'assets/products/placeholder.jpg';
  }

  getProductImage(imageFile: string | null | undefined, productName?: string): string {
    // Map specific product names to their image files
    if (productName) {
      const productImageMap: { [key: string]: string } = {
        'Green Tea': 'green_tea.jpg',
        'Earl Grey': 'Earl_grey.jpg',
        'Chamomile': 'chamo.jpg',
        'Chamomile Tea': 'chamo.jpg',
        'Jasmine Tea': 'jas.jpg',
        'Butter Croissant': 'butter.jpg',
        'Chocolate Croissant': 'choco_cro.jpg',
        'Banana Bread': 'banana.jpg',
        'Chocolate Chip Cookie': 'choco_chip.jpg',
        'Ethiopian Yirgacheffe': 'ethi.jpg',
        'Sumatran Dark Roast': 'dark.jpg',
        'Hazelnut Coffee': 'hazel.jpg',
        'Vanilla Bean Coffee': 'vanilla.jpg'
      };
      
      const mappedImage = productImageMap[productName];
      if (mappedImage) {
        return `assets/products/${mappedImage}`;
      }
    }
    
    // If imageFile is null, undefined, or empty, use placeholder
    if (!imageFile || imageFile.trim() === '') {
      return 'assets/products/placeholder.jpg';
    }
    
    // If imageFile doesn't have extension, add .jpg
    if (!imageFile.includes('.')) {
      imageFile = `${imageFile}.jpg`;
    }
    
    return `assets/products/${imageFile}`;
  }
}