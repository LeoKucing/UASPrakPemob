import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [cart, setCart] = useState([]);

  // Fungsi Tambah ke Keranjang
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        // Jika barang sudah ada, tambah quantity-nya
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      // Jika barang baru, masukkan dengan quantity 1
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Fungsi Ubah Jumlah Barang (Plus/Minus)
  const updateQuantity = (id, type) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === id) {
          const newQuantity =
            type === "plus" ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 }; // Minimal 1 pcs
        }
        return item;
      });
    });
  };

  // Fungsi Hapus Barang
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        username,
        setUsername,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
