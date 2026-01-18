import React from "react";
import {
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableNativeFeedback,
  TouchableOpacity,
  View,
} from "react-native";

const bmi = require("@/assets/images/bmi.png");

export default function Bmi() {
  return (
    <TouchableNativeFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* ส่วนเเสดงรูป bmi*/}
          <Image source={bmi} style={styles.appLogo} />

          {/* สว่นของช่องป้อนข้อมูล เเละปุ่มกด*/}
          <View style={styles.cardInputData}>
            <Text>ป้อนน้ำหนัก (kg.)</Text>
            <TextInput
              placeholder="ป้อนน้ำหนัก"
              keyboardType="numeric"
              style={styles.InputData}
            />
            <Text>ป้อนส่วนสูง (m.)</Text>
            <TextInput
              placeholder="ป้อนส่วนสูง"
              keyboardType="numeric"
              style={styles.InputData}
            />
            <View style={styles.btnContainer}>
              <TouchableOpacity style={styles.btnReset}>
                <Text style={{ color: "white", fontWeight: "bold" }}>
                  รีเซ็ต
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnCalculate}>
                <Text style={{ color: "white", fontWeight: "bold" }}>
                  คำนวณค่า BMI
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* สว่นของการเเสดงผล */}
          <View style={styles.cardShowResult}>
            <Text style={{ fontSize: 20, fontWeight: "bold", color: "green" }}>
              ค่า BMI
            </Text>
            <Text style={{ fontSize: 40, fontWeight: "bold", color: "gold" }}>
              0.00
            </Text>
            <Text style={{ fontSize: 20, fontWeight: "bold", color: "orange" }}>
              การเเปลผลค่า BMI
            </Text>
          </View>
        </ScrollView>
      </View>
    </TouchableNativeFeedback>
  );
}

const styles = StyleSheet.create({
  cardShowResult: {
    alignItems: "center",
    width: "100%",
    backgroundColor: "black",
    padding: 20,
    marginTop: 30,
    borderRadius: 10,
    shadowColor: "black",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.3,
    elevation: 5,
  },

  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 40,
    alignItems: "center",
  },
  appLogo: {
    width: 150,
    height: 150,
    marginTop: 15,
  },
  cardInputData: {
    width: "100%",
    backgroundColor: "white",
    padding: 20,
    marginTop: 30,
    borderRadius: 10,
    shadowColor: "black",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.3,
    elevation: 5,
  },
  InputData: {
    borderWidth: 1,
    padding: 15,
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 10,
  },
  btnContainer: {
    marginTop: 10,
    // flexDirection: "row",
    gap: 15,
  },
  btnReset: {
    // borderWidth: 1,
    padding: 15,
    borderRadius: 8,
    backgroundColor: "red",
    flex: 1,
    alignItems: "center",
  },
  btnCalculate: {
    // borderWidth: 1,
    padding: 15,
    borderRadius: 8,
    backgroundColor: "green",
    flex: 3,
    alignItems: "center",
  },
});
