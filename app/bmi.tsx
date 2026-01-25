import React, { useState } from "react";
import {
  Alert,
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
  // สร้าง state สำหรับจัดการข้อมูล
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmiValue, setBmiValue] = useState("0.00");
  const [bmiResult, setBmiResult] = useState("การเเปลผลค่า BMI");

  //  functions คำนวณ bmi
  const CalculateBmi = () => {
    //validate data ก่อนคือการตรวจสอบ / check ก่อน
    if (weight.length == 0 || height.length) {
      Alert.alert("WARNING!! ...", "กรุณาป้อนน้ำหนักเละส่วนสูงให้ถูกต้อง");
      return;
    }

    //คำนวณค่า bmi เเละ เเสดงผล
    //่ ท่า1
    // let w = Number(weight);
    // let h = Number(height);
    // let resultValue = w / (h * h);
    // setBmiValue(resultValue.toFixed(2) );
    //่ ท่า2
    let resultValue = Number(weight) / (Number(height) * Number(height));
    setBmiValue(resultValue.toFixed(2));

    //เเปลงค่า bmi เเละ เเสดงผล
    if (resultValue < 18.5) {
      setBmiResult("น้ำหนักน้อยไป");
    } else if (resultValue <= 22.9) {
      setBmiResult("น้ำหนักอยู่ในเกณฑ์ปกติ");
    } else if (resultValue <= 24.9) {
      setBmiResult("เริ่มอ้วน");
    } else if (resultValue <= 29.9) {
      setBmiResult("โรคอ้วนระดับ 1");
    } else {
      setBmiResult("โรคอ้วนระดับ 2");
    }
  };
  // functions รีเซ็ต Data
  const resetData = () => {
    setWeight("");
    setHeight("");
    setBmiValue("0.00");
    setBmiResult("การเเปลผลค่า BMI");
  };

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
              value={weight}
              onChangeText={setWeight}
            />
            <Text>ป้อนส่วนสูง (m.)</Text>
            <TextInput
              placeholder="ป้อนส่วนสูง"
              keyboardType="numeric"
              style={styles.InputData}
              value={height}
              onChangeText={setHeight}
            />
            <View style={styles.btnContainer}>
              <TouchableOpacity style={styles.btnReset} onPress={resetData}>
                <Text style={{ color: "white", fontWeight: "bold" }}>
                  RESET !
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnCalculate}
                onPress={CalculateBmi}
              >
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
              {bmiValue}
            </Text>
            <Text style={{ fontSize: 20, fontWeight: "bold", color: "orange" }}>
              {bmiResult}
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
    backgroundColor: "#f0f0f0",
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
