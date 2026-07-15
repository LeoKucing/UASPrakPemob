import { useContext } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { AppContext } from "../context/AppContext";

export default function DetailScreen({ route }) {
  const { product } = route.params;
  const { addToCart } = useContext(AppContext);

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert("Berhasil", `${product.title} telah ditambahkan ke keranjang!`);
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{ uri: product.thumbnail }} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      {/* Tombol Sticky di Bagian Bawah */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
          <Text style={styles.addToCartText}>+ Tambah ke Keranjang</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  image: { width: "100%", height: 300, resizeMode: "cover" },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold" },
  price: {
    fontSize: 22,
    color: "#28a745",
    marginVertical: 10,
    fontWeight: "bold",
  },
  description: { fontSize: 16, lineHeight: 24, color: "#555" },
  bottomBar: {
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  addToCartBtn: {
    backgroundColor: "#007BFF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  addToCartText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
