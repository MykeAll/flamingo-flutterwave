import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { COLORS } from "../../constants/colors";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Profile</Text>

        <Text style={styles.subtitle}>
          Manage your account, orders, saved items and settings.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: COLORS.text,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: COLORS.textSecondary,
  },
});



// import React from "react";
// import { StyleSheet, Text, View } from "react-native";

// import { COLORS } from "../../constants/colors";

// export default function ProfileScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Profile</Text>
//       <Text style={styles.subtitle}>Account, orders and settings.</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   title: {
//     fontSize: 28,
//     fontWeight: "700",
//     color: COLORS.text,
//   },

//   subtitle: {
//     marginTop: 8,
//     color: COLORS.textSecondary,
//   },
// });
