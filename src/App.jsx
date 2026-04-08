import { useState } from "react";
import { ProductsService } from "./api/products.service";
import { useFetch } from "./hooks/useFetch";
import { useDebounce } from "./hooks/useDebounce";
import ProductForm from "./Components/ProductForm";
import ProductList from "./Components/ProductList";

export default function App() {
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const debouncedSearch = useDebounce(search, 500);

  const {
    data: products,
    loading,
    error,
    setData,
  } = useFetch(
    (signal) =>
      ProductsService.getAll(
        debouncedSearch ? { q: debouncedSearch } : null,
        signal
      ),
    [debouncedSearch]
  );

  const handleCreate = async (data) => {
    const newProduct = await ProductsService.create(data);
    setData(prev => [...prev, newProduct]);
  };

  const handleUpdate = async (id, data) => {
    const updated = await ProductsService.update(id, data);

    setData(prev =>
      prev.map(p => (p.id === id ? updated : p))
    );

    setEditingProduct(null);
  };

  const handleDelete = async (id) => {
    await ProductsService.delete(id);
    setData(prev => prev.filter(p => p.id !== id));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error...</p>;

  return (
    <div>
      <h1>Products</h1>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ProductForm
        onSubmit={(data) => {
          if (editingProduct) {
            handleUpdate(editingProduct.id, data);
          } else {
            handleCreate(data);
          }
        }}
        editingProduct={editingProduct}
      />

      <ProductList
        products={products}
        onEdit={setEditingProduct}
        onDelete={handleDelete}
      />
    </div>
  );
}