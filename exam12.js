

let products = [
    {id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    {id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
    {id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
    {id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
    {id: "P05", name: "Tai nghe Sony ƯH-1000XM5", price: 350, category: "Phụ kiện", inStock: true },
];


const display = () => {
    const displayProducts = products.map((s) => {
        return `ID: ${s.id} Name: ${s.name} Price: ${s.price} Category: ${s.category} Instock: ${s.inStock}`
    }).join("\n\n");

    console.log(displayProducts);
}


const filterAndSort = () => {

    const filterProducts = products.filter((s) => s.inStock === true);

    if (filterProducts) {
        const sorted = filterProducts.toSorted((a,b) => b.price - a.price );
        console.log(sorted);
    }
}

filterAndSort();

const displayCategory = () => {

    const category = products.filter((s) => s.category === "Phụ kiện");

    if (category) {
        console.log(category);
    }

}

displayCategory();


const totalProducts = () => {

    const totalProduct = products.filter(s => s.inStock === true );

    const total = totalProduct.reduce((acc, cur) => {
        return acc += cur.price;
    },0);


    console.log(`Tổng giá trị bằng tiền của các mặt hàng trong kho là: ${total}`);
}

totalProducts();

