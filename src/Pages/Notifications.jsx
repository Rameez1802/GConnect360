import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Notifications = () => {
  return (
    <View >
      <Text style={styles.text}>No new notifications</Text>
    </View>
  )
}

export default Notifications

const styles = StyleSheet.create({
  text:{
    marginTop:400,
    textAlign:"center"
  }
})