// --- CÂU 1: Khai báo constructor function Product ---
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// --- CÂU 2: Khởi tạo mảng products (ít nhất 6 SP, 2 danh mục) ---
const products = [
    new Product(1, "Laptop Dell XPS", 35000000, 5, "Electronics", true),
    new Product(2, "Chuột Logitech", 500000, 20, "Accessories", true),
    new Product(3, "Bàn phím cơ", 1500000, 0, "Accessories", true), // Hết hàng
    new Product(4, "Màn hình LG", 4000000, 3, "Electronics", false), // Ngừng bán
    new Product(5, "Tai nghe Sony", 2500000, 10, "Accessories", true),
    new Product(6, "iPhone 15", 28000000, 8, "Electronics", true)
];

console.log("--- DANH SÁCH SẢN PHẨM BAN ĐẦU ---");
console.log(products);

// --- CÂU 3: Tạo mảng mới chỉ chứa name và price ---
const nameAndPrice = products.map(product => {
    return { name: product.name, price: product.price };
});
console.log("\n--- CÂU 3: Mảng Name và Price ---");
console.log(nameAndPrice);

// --- CÂU 4: Lọc các sản phẩm còn hàng (quantity > 0) ---
const availableProducts = products.filter(product => product.quantity > 0);
console.log("\n--- CÂU 4: Sản phẩm còn hàng trong kho ---");
console.log(availableProducts);

// --- CÂU 5: Kiểm tra có sản phẩm giá trên 30.000.000 hay không ---
// Phương thức .some() trả về true nếu có ít nhất 1 phần tử thỏa mãn
const hasExpensiveProduct = products.some(product => product.price > 30000000);
console.log("\n--- CÂU 5: Có sản phẩm giá trên 30tr không? ---");
console.log(hasExpensiveProduct ? "Có" : "Không");

// --- CÂU 6: Kiểm tra tất cả SP danh mục 'Accessories' có đang bán hay không ---
// B1: Lọc ra danh mục Accessories
// B2: Dùng .every() để kiểm tra tất cả phải là true
const accessories = products.filter(p => p.category === 'Accessories');
const areAllAccessoriesAvailable = accessories.every(p => p.isAvailable === true);

console.log("\n--- CÂU 6: Tất cả phụ kiện (Accessories) có đang bán không? ---");
console.log(areAllAccessoriesAvailable ? "Tất cả đều đang bán" : "Không phải tất cả đều đang bán");

// --- CÂU 7: Tính tổng giá trị kho hàng (price * quantity) ---
const totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);

// Format tiền tệ cho đẹp (tùy chọn)
const formatter = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });
console.log("\n--- CÂU 7: Tổng giá trị kho hàng ---");
console.log(formatter.format(totalInventoryValue));

// --- CÂU 8: Dùng for...of duyệt mảng và in thông tin ---
console.log("\n--- CÂU 8: Duyệt mảng bằng for...of ---");
for (const product of products) {
    // Sử dụng template string
    const status = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${product.name} - ${product.category} - ${status}`);
}

// --- CÂU 9: Dùng for...in in ra tên thuộc tính và giá trị ---
// for...in dùng để duyệt các key của một Object. Ta lấy ví dụ sản phẩm đầu tiên.
console.log("\n--- CÂU 9: Duyệt thuộc tính SP đầu tiên bằng for...in ---");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`Thuộc tính: ${key} - Giá trị: ${firstProduct[key]}`);
}

// --- CÂU 10: Lấy danh sách TÊN các SP đang bán VÀ còn hàng ---
// Điều kiện: isAvailable == true && quantity > 0
// Sau đó dùng map để chỉ lấy tên
const activeProductNames = products
    .filter(p => p.isAvailable === true && p.quantity > 0)
    .map(p => p.name);

console.log("\n--- CÂU 10: Tên các SP đang bán và còn hàng ---");
console.log(activeProductNames);