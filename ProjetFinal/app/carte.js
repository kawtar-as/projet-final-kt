import { useLocalSearchParams } from "expo-router"
import { useRef } from "react"
import { View,Text,StyleSheet } from "react-native"
import MapView, { Marker } from "react-native-maps";

export default function Carte(){
    const reff = useRef(null)
    let params = useLocalSearchParams()
    let usager = {
        latitude: Number(params.latPosition),
        longitude: Number(params.longPosition),
    }
     let commerce = {
        latitude: Number(params.latItem),
        longitude: Number(params.longItem),
    }
    function zoom(){
        reff.current.fitToCoordinates([usager,commerce]),
        {edgePadding: { top: 80, right: 80, bottom: 80, left: 80 }}
    }
    return(
        <View style = {styles.container}>
            <MapView
        ref={reff}
        style={styles.container}
        initialRegion={{
          latitude: usager.latitude,
          longitude: usager.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
              onMapReady={zoom}
      >
                <Marker coordinate={usager} title="Vous êtes ici"></Marker>
                <Marker pinColor="red" coordinate={commerce} title="Vous êtes ici"></Marker>
            </MapView>
            <Text>{params.na}</Text>
            <Text>{params.latItem}</Text>
            <Text>{params.longtItem}</Text>
            <Text>{params.laPosition}</Text>
            <Text>{params.longPosition}</Text>
            
        </View>
        
    )
    
}
const styles = StyleSheet.create({
        container :{
           flex:1, 
          
        },
       
    })
