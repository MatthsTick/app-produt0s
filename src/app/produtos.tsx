import { router } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Produtos() {
  const produtos = [
  {
    nome: "Mouse Gamer",
    descricao: "Mouse RGB com 6400 DPI",
    categoria: "Periféricos",
    valor: "120,00",
    imagem: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&auto=format&fit=crop&q=80",
  },
  {
    nome: "Teclado Mecânico",
    descricao: "Teclado com iluminação LED",
    categoria: "Periféricos",
    valor: "250,00",
    imagem: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&auto=format&fit=crop&q=80",
  },
];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Produtos</Text>

      <ScrollView>
        {produtos.map((item, index) => (
          <View style={styles.card} key={index}>
            <Image source={{ uri: item.imagem }} style={styles.image} />
            <Text style={styles.name}>{item.nome}</Text>
            <Text>{item.descricao}</Text>
            <Text>Categoria: {item.categoria}</Text>
            <Text>Valor: R$ {item.valor}</Text>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/cadastro")}>
        <Text style={styles.buttonText}>Cadastrar novo produto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  card: { borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 15, marginBottom: 15 },
  image: { width: 80, height: 80, alignSelf: "center", marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "bold" },
  button: { backgroundColor: "#16a34a", padding: 14, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});