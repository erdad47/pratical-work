//quest 1

const productName = "Indomie Noodles";
const category = "Food";
const price = 500;
let quantity = 20;
const inStock = true;

console.log(productName);
console.log(category);
console.log(price);
console.log(quantity);
console.log(inStock);
console.log(typeof price);

//quest 2

console.log(`${productName} (${category}) — ${price} RWF per unit`);
console.log(`${quantity} units in stock. In stock: ${inStock}`);
console.log(`Total value: ${price * quantity} RWF`);

//quest 3

console.log(price > 1000);
console.log(quantity === 20);
console.log(quantity !== 0);
console.log(`Remainder after splitting 3 ways: ${(price * quantity) % 3} RWF`);
console.log(`Price including 10% tax: ${price + (price * 10 / 100)} RWF`);


//quest 4


// Stock status checker
if (quantity === 0) {
  console.log("CRITICAL: Out of stock. Reorder immediately.");
} else if (quantity < 10) {
  console.log("WARNING: Low stock. Consider reordering.");
} else if (quantity <= 50) {
  console.log("OK: Healthy stock level.");
} else {
  console.log("FULL: Warehouse well stocked.");
}

//quest 5

const product = {
  name: "Indomie Noodles",
  category: "Food",
  price: 500,
  quantity: 20,
  inStock: true
};

// 1. Print each property using dot notation
console.log(product.name);
console.log(product.category);
console.log(product.price);
console.log(product.quantity);
console.log(product.inStock);

// 2. Print formatted summary
console.log(`${product.name} (${product.category}) — ${product.price} RWF, ${product.quantity} units in stock.`);

// 3. Apply 20% discount promotion
product.price = product.price - (product.price * 20 / 100);

// 4. Print new price
console.log(`Promotion price: ${product.price} RWF`);



