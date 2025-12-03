// ProductCard.js
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ product, onBuy }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.img }} style={styles.image} />
      <View style={styles.row}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{product.price}</Text>
      </View>
      <Text style={styles.short}>{product.short}</Text>
      <TouchableOpacity style={styles.buyBtn} onPress={() => onBuy(product)}>
        <Text style={styles.buyText}>Acheter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    width: "100%",
    maxWidth: 350,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  image: { width: "100%", height: 200, borderRadius: 10, marginBottom: 14 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  title: { fontWeight: "700", color: "#0f172a", fontSize: 18, flexShrink: 1, marginRight: 10 },
  price: { fontWeight: "700", color: "#ef4444", fontSize: 18 },
  short: { fontSize: 14, color: "#475569", marginBottom: 18 },
  buyBtn: { alignSelf: "center", backgroundColor: "#ef4444", paddingVertical: 10, paddingHorizontal: 40, borderRadius: 30 },
  buyText: { color: "white", fontWeight: "600", fontSize: 16 },
});
