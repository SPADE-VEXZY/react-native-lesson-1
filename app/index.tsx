import imageBackground from "@/assets/images/anime1.jpg";
import { Link } from "expo-router";
import React from "react";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const app = () => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: "column",
    },
    title: {
      color: "white",
      fontSize: 42,
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 120,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    image: {
      width: "100%",
      height: "100%",
      flex: 1,
      resizeMode: "cover",
      justifyContent: "center",
    },
    link: {
      color: "white",
      fontSize: 42,
      fontWeight: "bold",
      textAlign: "center",
      textDecorationLine: "underline",
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: 4,
    },
  });

  return (
    <View style={styles.container}>
      <ImageBackground
        source={imageBackground}
        resizeMode="cover"
        style={styles.image}
      >
        <Text style={styles.title}>Anime Shop</Text>
        <Link href={"/Shopping"} style={styles.link} asChild>
          <Pressable>
            <Text>Shopping</Text>
          </Pressable>
        </Link>
      </ImageBackground>
    </View>
  );
};

export default app;
