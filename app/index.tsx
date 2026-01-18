//rnfs
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

const bmi = require("@/assets/images/bmi.png");

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    //  โค้ดตั้งเวลานับถอยหลัง   .3 วินาที.
    const timer = setTimeout(() => {
      router.replace("/bmi");
    }, 3000);

    //สั่งให้โค้ดนับถอยหลังเเละหยุดทำงาน
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image source={bmi} style={styles.appLogo} />
      <Text style={styles.appName}>BMI Calculater</Text>
      <ActivityIndicator size="large" color={"white"} style={styles.actIn} />
      <Text style={styles.loadingText}>Loading....</Text>
    </View>
  );
}
// ------------------------------------------------
const styles = StyleSheet.create({
  appLogo: {
    width: 250,
    height: 250,
    marginBottom: 30,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
  appName: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
  },
  actIn: {
    marginTop: 60,
  },
  loadingText: {
    marginTop: 10,
    fontWeight: "bold",
    color: "yellow",
  },
});
