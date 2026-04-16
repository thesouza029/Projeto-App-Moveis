import { Text, View, Image, TextInput, Button,ScrollView } from 'react-native';
import { useState } from 'react';
import estilo from '../estilo';

export default function Home() {
   const [link, setLink] = useState('https://m.media-amazon.com/images/I/71fWaI5myqL.jpg');
   const [favorito, setFavorito] = useState(false);
   
   return (
      <ScrollView>
      <View style={estilo.home}>
         <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 }}>
            <Text style={estilo.texto}>Organize todos os seus livros aqui na Leiturando!</Text>
            <Text></Text>
            <Text style={{fontSize: 15, textAlign: 'center'}}>"Dê sempre o seu melhor naquilo que você está disposto a fazer"</Text>
            <Text style={{ marginTop: 20, fontSize: 18 }}>Livro Favorito:</Text>
            <Text></Text>
            {favorito ? (
               <>
                  <Text style={estilo.infoP}>Link da Imagem:</Text>
                  <TextInput value={link} onChangeText={setLink} style={estilo.Tinput} />
               </>
            ) : (
               <Image source={{ uri: link }} style={{ width: 200, height: 200, borderRadius: 20 }} />
            )}
         </View>
            <Text></Text>
         <View style={estilo.estiloButton2}>
            <Button title={favorito ? 'SALVAR' : 'EDITAR'} onPress={() => setFavorito(!favorito)} />
         </View>
      </View>
      </ScrollView>
   );
}