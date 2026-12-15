import { Image, StyleSheet, Text,Pressable, View } from 'react-native';
import {router} from 'expo-router'

// pesente la ville
export default function App(){



function gestion() {
router.push('/liste')


}
return(
<View style={styles.conteneur} >
     <Image style={styles.img} 
     source = {require('../assets/images/24031.jpg')}></Image>
     <Text>La ville de Joliette qui est à quebec</Text>
     <Pressable onPress={gestion}
       style={({ pressed }) => [styles.bouton, pressed && { opacity: 0.5 }]}>
       <Text style={styles.texteBouton}>Voir les commerces</Text>
    </Pressable>
     
</View>
   


)

}
const styles = StyleSheet.create({
    conteneur :{
       flex:1,
       alignItems:'center',
       justifyContent:'center'
    },
    img :{
        width:300,
        height:300
    },
    texteBouton:{
        fontSize: 20
    },
    bouton:{
        borderColor: "red",
        borderWidth:5
    }
})