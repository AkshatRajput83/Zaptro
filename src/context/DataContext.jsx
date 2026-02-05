import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);

  const fetchAllProducts = async () => {
    try {
      const res = await axios.get(
        "https://fakestoreapi.com/products?limit=150"
      );
      setData(res.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const getUniqueCategory = (items, property) => {
    if (!items || items.length === 0) return ["All"];
    const values = items.map((item) => item[property]).filter(Boolean);
    return ["All", ...new Set(values)];
  };

  const categoryOnlyData = getUniqueCategory(data, "category");
  const brandOnlyData = ["All", "Nike", "Adidas", "Puma"];

  return (
    <DataContext.Provider
      value={{
        data,
        setData,
        fetchAllProducts, // ✅ IMPORTANT
        categoryOnlyData,
        brandOnlyData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const getData = () => useContext(DataContext);
