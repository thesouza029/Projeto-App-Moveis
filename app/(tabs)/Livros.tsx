import { useState } from 'react';
import { Text, View, Image, ScrollView, Button, TextInput} from 'react-native';
import estilo from '../estilo';


 
export default function Livros(){
   const [livros, setLivros] = useState([
      { imagem: 'https://static.scientificamerican.com/dam/m/64ebf27b328487f2/original/artemis-roll-out.jpg?m=1768923395.018&w=600', titulo: 'Título \n Engenharia de Foguetes', resumo: 'Resumo \n Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec venenatis, neque nec elementum lacinia, nunc purus consectetur purus, in rhoncus tellus metus non lorem. Pellentesque id quam sed est porttitor fermentum. Proin non odio tempus, aliquet erat vel, pellentesque lorem. In ornare nunc at mi laoreet molestie. In dapibus velit et nisi aliquam volutpat. Nam sed dui ut orci imperdiet vehicula. Nunc quam felis, ullamcorper ac sodales dapibus, varius sed lectus. Suspendisse potenti. In in sapien et velit lacinia consectetur et eget neque.  .' },
      { imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn22eDqRX_ZU8_S3HiO8msqNjA1Yl84ksobA&s', titulo: 'Título \n Belezas de Lesoto', resumo: 'Resumo \n Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec venenatis, neque nec elementum lacinia, nunc purus consectetur purus, in rhoncus tellus metus non lorem. Pellentesque id quam sed est porttitor fermentum. Proin non odio tempus, aliquet erat vel, pellentesque lorem. In ornare nunc at mi laoreet molestie. In dapibus velit et nisi aliquam volutpat. Nam sed dui ut orci imperdiet vehicula. Nunc quam felis, ullamcorper ac sodales dapibus, varius sed lectus. Suspendisse potenti. In in sapien et velit lacinia consectetur et eget neque. Nulla sodales, justo quis vehicula mollis, arcu nisi molestie neque, ac .' },
      { imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-zVyLLOQyNXnxGSQ8BRsjdv2r9c0f75VuSQ&s', titulo: 'Título \n Sax do Básico ao Profissional em 3 minutos', resumo: 'Resumo \n Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec venenatis, neque nec elementum lacinia, nunc purus consectetur purus, in rhoncus tellus metus non lorem. Pellentesque id quam sed est porttitor fermentum. Proin non odio tempus, aliquet erat vel, pellentesque lorem. In ornare nunc at mi laoreet molestie. In dapibus velit et nisi aliquam volutpat. Nam sed dui ut orci imperdiet vehicula. Nunc quam felis, ullamcorper ac sodales dapibus, varius sed lectus. Suspendisse potenti. In in sapien et velit lacinia consectetur et eget .' },
   ]);
   const [novolivro, setNlivro] = useState({ imagem: '', titulo: '', resumo: '' });
   const [add, setAdd] = useState(false);
   const [imagem, setImagem] = useState('');
   const [titulo, setTitulo] = useState('');
   const [resumo, setResumo] = useState('');

   return(
      <ScrollView>
         {add ? (
            <>
            <Text style={estilo.infoP}>Link da Capa:</Text>
            <TextInput  onChangeText={setImagem} style={estilo.Tinput} />
            <Text style={estilo.infoP}>Título:</Text>
            <TextInput onChangeText={setTitulo} style={estilo.Tinput} />
            <Text style={estilo.infoP}>Descrição:</Text>
            <TextInput onChangeText={setResumo} style={estilo.Tinput} />
             
            </>
         ) : (
            
            <View>
               To
               {livros.map((livro) => (
                  <View style={estilo.li} key={livro.titulo}>
                     <View style={estilo.post}>
                        <Image style={estilo.imagemC} source={{ uri: livro.imagem }} />
                        <Text style={estilo.text}>{livro.titulo}</Text>
                        <Text>{livro.resumo}</Text>
                     </View>
                  </View>
               ))}
            </View>
         )}    


      </ScrollView>
   )
}

