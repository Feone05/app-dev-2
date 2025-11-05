package com.remoquillo.service;

import com.remoquillo.entity.ProductData;
import com.remoquillo.repository.ProductDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class ProductService {
    
    @Autowired
    private ProductDataRepository productDataRepository;
    
    public List<ProductData> getAllProducts() {
        List<ProductData> allProducts = productDataRepository.findAll();
        return removeDuplicates(allProducts);
    }
    
    private List<ProductData> removeDuplicates(List<ProductData> products) {
        // PRIMARY KEY: Use name + category (case-insensitive) as the definitive unique identifier
        // This ensures products with the same name in the same category are treated as duplicates
        Map<String, ProductData> uniqueProducts = new LinkedHashMap<>();
        
        for (ProductData product : products) {
            if (product.getName() == null || product.getCategoryName() == null) {
                continue; // Skip invalid products
            }
            
            // Create unique key based on name + category (this is the primary deduplication method)
            String name = product.getName().toLowerCase().trim();
            String category = product.getCategoryName().toLowerCase().trim();
            String uniqueKey = name + "::" + category;
            
            // Only keep the first occurrence of each name+category combination
            if (!uniqueProducts.containsKey(uniqueKey)) {
                uniqueProducts.put(uniqueKey, product);
            }
        }
        
        // Secondary check: If we have IDs, also deduplicate by ID to catch any edge cases
        Map<Long, ProductData> idMap = new LinkedHashMap<>();
        List<ProductData> finalResult = new ArrayList<>();
        
        for (ProductData product : uniqueProducts.values()) {
            if (product.getId() != null && product.getId() > 0) {
                // If we haven't seen this ID before, add it
                if (!idMap.containsKey(product.getId())) {
                    idMap.put(product.getId(), product);
                    finalResult.add(product);
                }
            } else {
                // Products without ID - already deduplicated by name+category above
                finalResult.add(product);
            }
        }
        
        return finalResult;
    }
    
    public Optional<ProductData> getProductById(Long id) {
        return productDataRepository.findById(id);
    }
    
    public List<ProductData> getProductsByCategory(String categoryName) {
        List<ProductData> products = productDataRepository.findByCategoryName(categoryName);
        return removeDuplicates(products);
    }
    
    public List<ProductData> searchProducts(String name) {
        List<ProductData> products = productDataRepository.findByNameContainingIgnoreCase(name);
        return removeDuplicates(products);
    }
    
    public ProductData saveProduct(ProductData product) {
        return productDataRepository.save(product);
    }
    
    public void deleteProduct(Long id) {
        productDataRepository.deleteById(id);
    }
}

