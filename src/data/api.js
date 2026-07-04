// 9. API Layer ( Tree-shakable, Lightweight)
export const fetchProducts = async () => {
    const res = await fetch("/products.json");
    return res.json();
}

export const fetchProductsById = async (id) => {
    const res = await fetch(`/products/${id}.json`);
    return res.json();
}