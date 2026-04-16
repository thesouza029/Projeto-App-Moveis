// estilo.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  Tinput:
  {fontSize: 18, marginTop: 5, backgroundColor: '#fff', borderRadius: 5, padding: 5},

  centro:{
    textAlign:'center',
  },

   li:{
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 70,
   },
  container: {

    justifyContent: 'center', 
    alignItems: 'center',     
    backgroundColor: 'lightblue',
  },

  post: {
    width: '70%',
    backgroundColor: 'lightblue',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center',
    flexDirection: 'column',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  imagemC: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },

  text: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
  },
  fhome: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center', 
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
    ftext: {
    width: '80%',

  },
 perfil:
 {
      width: '80%',
      height: '100%',
      backgroundColor: 'lightblue',
      borderRadius: 30,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      padding: 20,
      marginTop: 50
 },
  imagemPerfil:
    {width: 100, height: 100, borderRadius: 50},
  infoP:
    {fontSize: 18, marginTop: 10},
  nomeP:
    {fontSize: 32, marginTop: 10, fontWeight: 'bold'},
  estiloButton:
   {marginTop: 16,
     width: '100%', 
     alignItems: 'center'},
  estiloButton2:
     {marginTop: '50%',
     width: '100%', 
     alignItems: 'center'},

  home:
  {
        flex: 1,
        backgroundColor: '#ffffffbe',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',

    },

 texto: { textAlign: 'center', padding: 10, fontSize: 22, fontStyle: 'italic' },
});