import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import styles from '../assets/styles/ScreenStyles'
import { desserts } from '../data/menuData'

const DessertsScreen = () => {
  return (
    <ScrollView style={styles.container}>
        <View style={styles.content}>
            <Text style={styles.icon}></Text>
            <Text style={styles.title}>ของหวาน</Text>
            <Text style={styles.subtitle}>เมนูแนะนำ {desserts.length}</Text>

            {desserts.map((d) => (
                <View key={d.id} style={styles.menuCard}>
                    <Text style={styles.menuEmoji}>{d.emoji}</Text>
                    <View style={styles.menuInfo}>
                        <Text style={styles.menuName}>{d.name}</Text>
                        <Text style={styles.menuPrice}>{d.price} ดอลล่า</Text>
                    </View>
                    <View style={styles.menuButton}>
                        <Text style={styles.menuButtonText}>สั่ง</Text>
                    </View>
                </View>
            ))}
        </View>
    </ScrollView>
  )
}

export default DessertsScreen