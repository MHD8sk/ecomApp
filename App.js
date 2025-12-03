import { View, FlatList, StyleSheet, Alert, Image, Text, TouchableOpacity } from "react-native";

function ProductCard({ product, onBuy }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.img }} 
        style={styles.image}
        resizeMode="cover"
      />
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

export default function App() {

  const products = [
    {
      id: "1",
      title: "Casque Audio ZX-500",
      price: "129.99€",
      img: "https://fullpix.ma/wp-content/uploads/2024/06/sony-wh-ch520-noir-casque-audio-sans-fil.png",
      short: "Casque bluetooth avec réduction de bruit active et 30h d'autonomie."
    },
    {
      id: "2",
      title: "Enceinte Bluetooth X100",
      price: "89.99€",
      img: "https://m.media-amazon.com/images/I/81wdmgabXFL._AC_SL1500_.jpg",
      short: "Enceinte portable avec son puissant et autonomie 12h."
    },
    {
      id: "3",
      title: "Smartwatch S1",
      price: "199.99€",
      img: "https://m.media-amazon.com/images/I/7161CULzh+L._AC_SL1500_.jpg",
      short: "Montre connectée avec suivi cardio, notifications et GPS."
    },
  ];

  const handleBuy = (product) => {
    Alert.alert("Produit ajouté au panier", `${product.title} a été ajouté.`);
  };

  return (
    <View style={styles.page}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} onBuy={handleBuy} />}
        contentContainerStyle={{ paddingBottom: 20, alignItems: "center" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f3f4f6", padding: 20 },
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
