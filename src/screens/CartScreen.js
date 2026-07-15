import { useContext } from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { AppContext } from "../context/AppContext";

export default function CartScreen({ navigation }) {
  // Tambahkan prop navigation di sini
  const { cart, updateQuantity, removeFromCart } = useContext(AppContext);

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      {/* Area yang bisa diklik untuk melihat Detail Produk */}
      <TouchableOpacity
        style={styles.productDetailsArea}
        onPress={() => navigation.navigate("Detail", { product: item })}
      >
        <Image source={{ uri: item.thumbnail }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>
      </TouchableOpacity>

      {/* Area Aksi (Plus, Minus, Hapus) */}
      <View style={styles.actionArea}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, "minus")}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{item.quantity}</Text>
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, "plus")}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => removeFromCart(item.id)}
          style={styles.deleteBtn}
        >
          <Text style={styles.deleteText}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Keranjang Belanja</Text>
      {cart.length === 0 ? (
        <Text style={styles.empty}>Keranjang Anda masih kosong.</Text>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f4f4f4",
    marginTop: 30,
  },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  empty: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#777" },
  cartItem: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  productDetailsArea: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  image: { width: 60, height: 60, borderRadius: 6 },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 16, fontWeight: "bold" },
  price: { color: "#28a745", marginTop: 4, fontWeight: "bold" },
  actionArea: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    paddingTop: 10,
  },
  quantityContainer: { flexDirection: "row", alignItems: "center" },
  qtyBtn: {
    backgroundColor: "#e2e6ea",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  qtyText: { fontSize: 18, fontWeight: "bold", color: "#333" },
  quantity: { marginHorizontal: 16, fontSize: 16, fontWeight: "bold" },
  deleteBtn: {
    backgroundColor: "#dc3545",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
});
