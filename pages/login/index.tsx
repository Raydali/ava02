import React,{ useState } from "react";
import { style } from "./styles";
import Logo from '../../assets/logo.png'
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import {Text, View,Image, Alert} from 'react-native'
import { useNavigation,NavigationProp  } from '@react-navigation/native';
import {MaterialIcons,Octicons} from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = { name?: string; email: string; password: string };

const USERS_KEY = '@app02_users';
const CURRENT_USER_KEY = '@app02_current_user';

export default function Login (){
  const navigation = useNavigation<NavigationProp<any>>();

  const [email,setEmail]               = useState('');
  const [password,setPassword]         = useState('');
  const [showPassword,setShowPassword] = useState(true);
  const [loading,setLoading]           = useState(false);

  async function getLogin() {
    try {
      setLoading(true);
      if (!email || !password) {
        Alert.alert('Atenção','Informe os campos obrigatórios!');
        return;
      }

      const raw = await AsyncStorage.getItem(USERS_KEY);
      const list: User[] = raw ? JSON.parse(raw) : [];

      const ok = list.find(u =>
        String(u.email).toLowerCase().trim() === String(email).toLowerCase().trim() &&
        String(u.password) === String(password)
      );

      if (ok) {
        // Salva o usuário atual (usado para exibir "Olá, {Nome}" nas telas internas)
        await AsyncStorage.setItem(
          CURRENT_USER_KEY,
          JSON.stringify({ name: ok.name ?? '', email: ok.email })
        );

        navigation.reset({ index: 0, routes: [{ name: 'BottomRoutes' }] });
        return;
      }

      Alert.alert('Atenção','E-mail ou senha inválida!');
    } catch (error) {
      console.log(error);
      Alert.alert('Erro','Não foi possível efetuar o login.');
    } finally {
      setLoading(false);
    }
  }

  return(
    <View style={style.container}>
      <View style={style.boxTop}>
        <Image 
          source={Logo} 
          style={style.logo}
          resizeMode="contain"
        />
        <Text style={style.text}>GERENCIADOR DE TAREFAS</Text>
      </View>

      <View style={style.boxMid}>
        <Input 
          title="ENDEREÇO E-MAIL"
          value={email}
          onChangeText={setEmail}
          IconRigth={MaterialIcons}
          iconRightName="email"
          onIconRigthPress={()=>{}}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Input 
          title="SENHA"
          value={password}
          onChangeText={setPassword}
          IconRigth={Octicons}
          iconRightName={showPassword? "eye-closed":"eye"}
          onIconRigthPress={()=>setShowPassword(!showPassword)}
          secureTextEntry={true}
          multiline={false}
        />
      </View>

      <View style={style.boxBottom}>
        <Button text="ENTRAR" loading={loading} onPress={getLogin}/>
      </View>

      <Text style={style.textBottom}>
        Não tem conta?{' '}
        <Text style={style.textBottomCreate} onPress={() => navigation.navigate('SignUp')}>
          Crie agora
        </Text>
      </Text>
    </View>
  )
}
