// product-schema.js
function generateProductSchema(product) {
  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": product.images,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": "MegaMallify"
    },
    "offers": {
      "@type": "Offer",
      "url": product.url,
      "priceCurrency": "BDT",
      "price": product.price,
      "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "seller": {
        "@type": "Organization",
        "name": "MegaMallify"
      }
    },
    "aggregateRating": product.rating ? {
      "@type": "AggregateRating",
      "ratingValue": product.rating.value,
      "reviewCount": product.rating.count
    } : undefined
  };
}

// উদাহরণ ব্যবহার
const sampleProduct = {
  id: 1,
  name: "Red Cotton T-Shirt",
  images: [
    "https://megamallify.netlify.app/images/red-tshirt-1.jpg",
    "https://megamallify.netlify.app/images/red-tshirt-2.jpg"
  ],
  description: "High-quality 100% cotton red t-shirt with premium finish",
  price: "499",
  inStock: true,
  url: "https://megamallify.netlify.app/product/1/red-cotton-tshirt",
  rating: {
    value: "4.5",
    count: "28"
  }
};

const schema = generateProductSchema(sampleProduct);
console.log(JSON.stringify(schema, null, 2));