import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Transport = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Coming Soon</Text>
    </View>
  )
}

export default Transport

const styles = StyleSheet.create({
  container: {
    flex: 1,                    // take full screen
    justifyContent: "center",   // vertical center
    alignItems: "center",       // horizontal center
  },

  text: {
    fontSize: 20,
    fontWeight: "600",
  }
})