import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Alert } from 'react-native';
import { Button, TextInput } from 'react-native-paper';

export default ({ navigation }) => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const limpar = () => {
    setUsuario('');
  };

  const validacaoUsuario = props => {
    if (usuario.trim() === 'senac' && password.trim() === 'senac') {
      navigation.navigate('MenuPrincipal');
      close();
    } else {
      Alert.alert('Usuário ou senha inválidos!!!');
      setUsuario('');
      setPassword('');
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.login_header}>
          <Image
            source={require('../assets/pet_logo.png')}
            style={styles.logo}
          />
        </View>
        <View style={styles.conteudo_usuario}>
          <TextInput
            returnKeyLabel="next"
            clearButtonMode="always"
            maxLength={50}
            label="Nome completo: "
            left={<TextInput.Icon icon="account" />}
            right={
              <TextInput.Icon icon="close-circle-outline" onPress={limpar} />
            }
            style={styles.txtUsuario}
            mode="outlined"
            value={usuario}
            onChangeText={text => setUsuario(text)}
          />

          <TextInput
            returnKeyLabel="next"
            maxLength={11}
            label="CPF: "
            left={<TextInput.Icon icon="account" />}
            right={
              <TextInput.Icon icon="close-circle-outline" onPress={limpar} />
            }
            style={styles.txtUsuario}
            mode="outlined"
            value={usuario}
            onChangeText={text => setUsuario(text)}
          />

          <TextInput
            returnKeyLabel="next"
            maxLength={100}
            label="Email: "
            left={<TextInput.Icon icon="account" />}
            right={
              <TextInput.Icon icon="close-circle-outline" onPress={limpar} />
            }
            style={styles.txtUsuario}
            mode="outlined"
            value={usuario}
            onChangeText={text => setUsuario(text)}
          />

          <TextInput
            returnKeyLabel="next"
            maxLength={100}
            label="Confirme seu e-mail: "
            left={<TextInput.Icon icon="account" />}
            right={
              <TextInput.Icon icon="close-circle-outline" onPress={limpar} />
            }
            style={styles.txtUsuario}
            mode="outlined"
            value={usuario}
            onChangeText={text => setUsuario(text)}
          />

          <TextInput
            returnKeyLabel="next"
            maxLength={12}
            label="Senha: "
            left={<TextInput.Icon icon="account" />}
            right={
              <TextInput.Icon icon="close-circle-outline" onPress={limpar} />
            }
            style={styles.txtUsuario}
            mode="outlined"
            value={usuario}
            onChangeText={text => setUsuario(text)}
          />

          <TextInput
            returnKeyLabel="next"
            maxLength={12}
            label="Digite sua senha novamente: "
            left={<TextInput.Icon icon="account" />}
            right={
              <TextInput.Icon icon="close-circle-outline" onPress={limpar} />
            }
            style={styles.txtUsuario}
            mode="outlined"
            value={usuario}
            onChangeText={text => setUsuario(text)}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEFDF9',
  },
  login_header: {
    alignItems: 'center',
    margin: 20,
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },

  conteudo_usuario: {
    marginTop: 30,
    alignSelf: 'center',
    width: '90%',
  },

  titulo: {
    fontFamily: 'PassionOne-Bold',
    fontSize: 30,
    color: '#F79829',
  },
  barraProgresso: {
    width: 300,
    height: 10,
    borderRadius: 5,
    marginTop: 10,
  },

  txtUsuario: {
    margin: 20,
  },
  txtSenha: {
    marginTop: 20,
  },
  button_Login: {
    marginTop: 20,
    borderRadius: 10,
    padding: 10,
  },
  button_cadastrar: {
    marginTop: 20,
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#F79829',
    color: '#fff',
  },
  txtButton: {
    fontSize: 18,
  },
});
