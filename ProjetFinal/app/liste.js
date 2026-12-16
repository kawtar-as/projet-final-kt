import * as Location from "expo-location"
import {  Pressable,StyleSheet, FlatList,Text, View,ActivityIndicator } from 'react-native';
import { useEffect,useState } from 'react';
import { commerces } from "../data/commerces";
import Slider from '@react-native-community/slider';
import haversine from 'haversine-distance'
import {router} from 'expo-router'
// s occup de la position et des commerces 
export default function Liste(){

const [position,setPosition] = useState(null)
const [chargement,setChargement] = useState(true)
const [erreur,setErreur] = useState(null)
const [rayon,setRayon] = useState(2000)
const [filtre,setFiltre] = useState([]);
useEffect(()=>{
    async function trouverPosition() {
     const { status } = await Location.requestForegroundPermissionsAsync();
       if (status !== "granted"){
            setErreur("refus");
            setChargement(false);
       }else{
        const resultat = await Location.getCurrentPositionAsync({});
        setPosition(resultat.coords);
        setChargement(false);
       }
    }
    trouverPosition(); }
    ,[]
)
useEffect(()=>{
  
 if(position !==null ) setFiltre(commerces.filter(commerce =>haversine(position,commerce) <= rayon ))}
 ,[position,rayon] 
)

if (chargement){
    return <ActivityIndicator></ActivityIndicator>
}
else if(erreur != null ){
    return <Text>Erreur</Text>
}
function appel(item){
  const params = {
    nom: item.nom,
    latItem: item.latitude,
    longItem: item.longitude,
    latPosition: position.latitude,
    longPosition: position.longitude,
  };
  router.push({ pathname: "/carte", params: params });
}
return(
   <View style={styles.conteneur}>
  <Text>Latitude : {position.latitude}</Text>
  <Text>Longitude : {position.longitude}</Text>

   <Text>Rayon : {rayon} mètres</Text>
    <Slider
      value={2000}
      minimumValue={0}
      maximumValue={5000}
      step={10}
      onValueChange={setRayon}
    />

    <FlatList
      data={filtre}
      renderItem={({ item }) => <Pressable onPress={() =>appel(item)}>
        <Text>{item.nom} Distance :{Math.round(haversine(position,item)) }m </Text></Pressable>}
      keyExtractor={(item) => item.id.toString()}
    />
    
  </View>
)
}
const styles = StyleSheet.create({
    conteneur :{
       flex:1, 
       justifyContent:'center',
        marginTop:40,
        marginLeft:10
    },
   
})