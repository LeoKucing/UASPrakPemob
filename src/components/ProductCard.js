import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProductCard({ product, onPress, onAddToCart }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>
      {/* Tombol Add to Cart */}
      {onAddToCart && (
        <TouchableOpacity style={styles.cartBtn} onPress={onAddToCart}>
          <Text style={styles.cartBtnText}>+ Beli</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#fff",
    marginVertical: 6,
    borderRadius: 8,
    padding: 10,
    elevation: 2,
    alignItems: "center",
  },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { marginLeft: 12, flex: 1 },
  title: { fontSize: 16, fontWeight: "bold" },
  price: { fontSize: 14, color: "#28a745", marginTop: 4 },
  cartBtn: {
    backgroundColor: "#007BFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  cartBtnText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
});
