import {View, Text, Image, Button, TextInput, ScrollView} from 'react-native';
import {useState} from 'react';
import estilo from '../estilo';

export default function App() {
  const [link, setLink] = useState('https://reactnative.dev/img/tiny_logo.png');
  const [usuario, setUsuario] = useState('Souza');
  const [email, setEmail] = useState('email@exemplo.com');
  const [senha, setSenha] = useState('123456');
  const [numero, setNumero] = useState('9999-9999');
  const [nascimento, setNascimento] = useState('14/08/2007');
  const [editando, setEditando] = useState(false);

  return (
    <ScrollView>
    <View style={estilo.perfil}>
      <Image source={{uri: link }} style={estilo.imagemPerfil} />
      <Text style={estilo.nomeP}>{usuario}</Text>
      <View>
        
        {editando ? (
          
          <>
            <Text style={estilo.infoP}>Link da Imagem:</Text>
            <TextInput value={link} onChangeText={setLink} style={estilo.Tinput} />
            <Text style={estilo.infoP}>Usuário:</Text>
            <TextInput value={usuario} onChangeText={setUsuario} style={estilo.Tinput} />
            <Text style={estilo.infoP}>Email:</Text>
            <TextInput value={email} onChangeText={setEmail} style={estilo.Tinput} />
            <Text style={estilo.infoP}>Senha:</Text>
            <TextInput value={senha} onChangeText={setSenha} style={estilo.Tinput} />
            <Text style={estilo.infoP}>Número:</Text>
            <TextInput value={numero} onChangeText={setNumero} style={estilo.Tinput} />
            <Text style={estilo.infoP}>Nascimento:</Text>
            <TextInput value={nascimento} onChangeText={setNascimento}  style={estilo.Tinput} />
          </>
        ) : (
          <>

            <Text style={estilo.infoP}>Email: {email}</Text>
            <Text style={estilo.infoP}>Senha: {senha}</Text>
            <Text style={estilo.infoP}>Número: {numero}</Text>
            <Text style={estilo.infoP}>Data de Nascimento: {nascimento}</Text>
          </>
        )}
      </View>
      <View style={estilo.estiloButton}>
        <Button title={editando ? 'SALVAR' : 'EDITAR'} onPress={() => setEditando(!editando)} />
      </View>
    </View>
    </ScrollView>
  );
}