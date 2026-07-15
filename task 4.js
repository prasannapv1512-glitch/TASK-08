let purchaseDate = new Date();

let warrantyExpiry = new Date(purchaseDate);

warrantyExpiry.setFullYear(warrantyExpiry.getFullYear() + 2);

console.log("Purchase Date : " + purchaseDate.toLocaleDateString());
console.log("Warranty Expiry : " + warrantyExpiry.toLocaleDateString());