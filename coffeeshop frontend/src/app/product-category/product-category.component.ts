import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Product } from '../model/product';
import { ProductService } from '../service/product.service';
import { PriceFormatService } from '../service/price-format.service';
import { CartService } from '../service/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product-category',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-category.component.html',
  styleUrls: ['./product-category.component.css']
})
export class ProductCategoryComponent implements OnInit, OnDestroy {
  public allProducts: Product[] = [];
  public filteredProducts: Product[] = [];
  public selectedCategory: string = '';
  public searchQuery: string = '';
  private subscriptions: Subscription[] = [];

  constructor(
    private productService: ProductService,
    public priceFormatService: PriceFormatService,
    private route: ActivatedRoute,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const paramsSub = this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || '';
      this.searchQuery = params['search'] || '';
      this.loadProducts();
    });
    this.subscriptions.push(paramsSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadProducts(): void {
    // Fetch products from backend API
    const productsSub = this.productService.getData().subscribe({
      next: (data) => {
        console.log('Raw data from API:', data.length, 'products');
        
        // Filter out Accessories products first
        let products = data.filter(product => product.categoryName !== 'Accessories');
        console.log('After filtering Accessories:', products.length);
        
        // Debug: Check for Chamomile Tea duplicates
        const chamomileProducts = products.filter(p => 
          p.name && p.name.toLowerCase().includes('chamomile')
        );
        console.log('Chamomile Tea products found:', chamomileProducts.length);
        chamomileProducts.forEach((p, i) => {
          console.log(`Chamomile ${i + 1}:`, { id: p.id, name: p.name, category: p.categoryName });
        });
        
        // Remove duplicates as a safety measure - do this multiple times to catch all duplicates
        products = this.removeDuplicates(products);
        console.log('After first deduplication:', products.length);
        
        products = this.removeDuplicates(products); // Double pass to ensure all duplicates are removed
        console.log('After second deduplication:', products.length);
        
        // Final check for Chamomile Tea
        const chamomileAfter = products.filter(p => 
          p.name && p.name.toLowerCase().includes('chamomile')
        );
        console.log('Chamomile Tea after deduplication:', chamomileAfter.length);
        
        this.allProducts = products;
        this.filterProducts();
        console.log('Final allProducts count:', this.allProducts.length);
        console.log('Final filteredProducts count:', this.filteredProducts.length);
        
        // Final check in filtered products
        const chamomileInFiltered = this.filteredProducts.filter(p => 
          p.name && p.name.toLowerCase().includes('chamomile')
        );
        console.log('Chamomile Tea in filteredProducts:', chamomileInFiltered.length);
      },
      error: (error) => {
        console.error('Error loading products:', error);
        // Show fallback data if API fails
        this.loadFallbackData();
      }
    });
    this.subscriptions.push(productsSub);
  }

  removeDuplicates(products: Product[]): Product[] {
    if (!products || products.length === 0) {
      return [];
    }

    // PRIMARY KEY: Use name + category (case-insensitive) as the definitive unique identifier
    // This ensures products with the same name in the same category are treated as duplicates
    const uniqueProducts = new Map<string, Product>();
    const seenIds = new Set<number>();
    
    for (const product of products) {
      if (!product.name || !product.categoryName) {
        continue; // Skip invalid products
      }
      
      // Normalize name and category - remove all whitespace and convert to lowercase
      const name = (product.name || '').toLowerCase().replace(/\s+/g, ' ').trim();
      const category = (product.categoryName || '').toLowerCase().replace(/\s+/g, ' ').trim();
      const uniqueKey = `${name}::${category}`;
      
      // Check if we've already seen this product by name+category OR by ID
      const alreadyExists = uniqueProducts.has(uniqueKey) || 
                           (product.id && product.id > 0 && seenIds.has(product.id));
      
      if (!alreadyExists) {
        uniqueProducts.set(uniqueKey, product);
        if (product.id && product.id > 0) {
          seenIds.add(product.id);
        }
      }
    }
    
    // Convert to array - this should already be deduplicated
    let result = Array.from(uniqueProducts.values());
    
    // Final aggressive pass: Remove any remaining duplicates by strict name matching
    // This catches edge cases like "Chamomile Tea" vs "Chamomile  Tea" (extra spaces)
    const finalMap = new Map<string, Product>();
    for (const product of result) {
      const strictKey = `${(product.name || '').toLowerCase().replace(/\s+/g, ' ').trim()}::${(product.categoryName || '').toLowerCase().replace(/\s+/g, ' ').trim()}`;
      if (!finalMap.has(strictKey)) {
        finalMap.set(strictKey, product);
      }
    }
    
    return Array.from(finalMap.values());
  }

  loadFallbackData(): void {
    console.warn('Using fallback data - backend may not be running');
    this.allProducts = [
      {
        id: 1,
        name: 'Premium Arabica Coffee Blend',
        description: 'Smooth and rich arabica coffee beans',
        categoryName: 'Coffee',
        imageFile: 'coffee_arabica.jpg',
        price: 299.00,
        unitOfMeasure: 'bag',
        image: 'assets/products/cuetec_cynergy.jpg',
        category: 'Coffee',
        rating: 5,
        reviews: 0,
        inStock: true,
        brand: 'House Blend'
      },
      {
        id: 2,
        name: 'Chocolate Croissant',
        description: 'Fresh baked croissant with premium chocolate',
        categoryName: 'Pastries',
        imageFile: 'croissant_chocolate.jpg',
        price: 89.00,
        unitOfMeasure: 'piece',
        image: 'assets/products/predator_black.jpg',
        category: 'Pastries',
        rating: 4,
        reviews: 0,
        inStock: true,
        brand: 'Bakery Fresh'
      }
    ];
    this.filterProducts();
  }

  filterProducts(): void {
    let filtered = this.allProducts;

    // Always exclude Accessories products
    filtered = filtered.filter(product => product.categoryName !== 'Accessories');

    // Filter by category if selected
    if (this.selectedCategory) {
      filtered = filtered.filter(product =>
        product.categoryName === this.selectedCategory
      );
    }

    // Filter by search query if provided
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        (product.name && product.name.toLowerCase().includes(query)) ||
        (product.description && product.description.toLowerCase().includes(query)) ||
        (product.categoryName && product.categoryName.toLowerCase().includes(query)) ||
        (product.brand && product.brand.toLowerCase().includes(query))
      );
      // Make sure Accessories are still excluded from search results
      filtered = filtered.filter(product => product.categoryName !== 'Accessories');
    }

    // Remove duplicates from filtered results - CRITICAL
    filtered = this.removeDuplicates(filtered);
    
    // Final pass: Ensure no duplicates by name+category (case-insensitive, normalized)
    const finalUnique = new Map<string, Product>();
    const seenIds = new Set<number>();
    
    for (const product of filtered) {
      const normalizedName = (product.name || '').toLowerCase().replace(/\s+/g, ' ').trim();
      const normalizedCategory = (product.categoryName || '').toLowerCase().replace(/\s+/g, ' ').trim();
      const key = `${normalizedName}::${normalizedCategory}`;
      
      // Check both key and ID to prevent duplicates
      const isDuplicate = finalUnique.has(key) || 
                         (product.id && product.id > 0 && seenIds.has(product.id));
      
      if (!isDuplicate) {
        finalUnique.set(key, product);
        if (product.id && product.id > 0) {
          seenIds.add(product.id);
        }
      }
    }

    // Final result
    const result = Array.from(finalUnique.values());
    
    // Special handling: If there are still multiple Chamomile Tea entries, keep only the first one
    const chamomileTeas = result.filter(p => 
      p.name && p.name.toLowerCase().trim().includes('chamomile') &&
      p.categoryName && p.categoryName.toLowerCase().trim() === 'tea'
    );
    
    if (chamomileTeas.length > 1) {
      // Remove all Chamomile Tea entries and add back only the first one
      const withoutChamomile = result.filter(p => 
        !(p.name && p.name.toLowerCase().trim().includes('chamomile') &&
          p.categoryName && p.categoryName.toLowerCase().trim() === 'tea')
      );
      const firstChamomile = chamomileTeas[0];
      this.filteredProducts = [...withoutChamomile, firstChamomile];
    } else {
      this.filteredProducts = result;
    }
  }

  trackByProductId(index: number, product: Product): string {
    // Create a truly unique identifier for Angular's change detection
    if (product.id && product.id > 0) {
      return `product_id_${product.id}`;
    }
    // For products without ID, use normalized name+category
    const normalizedName = (product.name || '').toLowerCase().replace(/\s+/g, '_').trim();
    const normalizedCategory = (product.categoryName || '').toLowerCase().replace(/\s+/g, '_').trim();
    return `product_${normalizedName}_${normalizedCategory}_${index}`;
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

  handleImageError(event: any): void {
    console.warn('Image failed to load:', event.target.src);
    event.target.src = 'assets/products/placeholder.jpg';
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
    alert(`${product.name} added to cart!`);
  }
}