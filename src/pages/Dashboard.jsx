import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";
import { getProducts, searchProducts } from "../services/api";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  const fetchData = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSearch = async (value) => {
    setQuery(value);
    if (value.trim() === "") {
      fetchData();
    } else {
      const res = await searchProducts(value);
      setProducts(res.data);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Dashboard</h2>

      <SearchBar value={query} onChange={handleSearch} />

      <ProductTable products={products} />
    </div>
  );
}
