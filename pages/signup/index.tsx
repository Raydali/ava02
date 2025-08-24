import React, { useState } from 'react';
import { View, Text, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

type User = { name: string; email: string; password: string };
const USERS_KEY = '@app02_users';

export default function SignUp(){
  const navigation = useNavigation<NavigationProp<any>>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function saveUser(user: User){
    const raw = await AsyncStorage.getItem(USERS_KEY);
    const list: User[] = raw ? JSON.parse(raw) : [];
    if (list.some(u => u.email.toLowerCase() === user.email.toLowerCase())){
      throw new Error('E-mail já cadastrado.');
    }
    list.push(user);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(list));
  }

  async function onCreate(){
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name.trim() || !email.trim() || !password){
      Alert.alert('Atenção', 'Preencha nome, e-mail e senha.');
      return;
    }
    if (!emailOk){
      Alert.alert('Atenção', 'Informe um e-mail válido.');
      return;
    }
    try {
      await saveUser({ name: name.trim(), email: email.trim(), password });
      Alert.alert('Sucesso', 'Conta criada com sucesso!', [
        { text: 'OK', onPress: () => navigation.navigate('Login') }
      ]);
    } catch (e: any){
      Alert.alert('Erro', e?.message || 'Não foi possível criar a conta.');
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex:1 }}>
      <View style={{ flex:1, padding:30, justifyContent:'center', gap:20 }}>
        <Text style={{ fontSize:30, fontWeight:'700', marginBottom:4 }}>Criar conta</Text>

        <Input title="NOME" value={name} onChangeText={setName} placeholder="Seu nome completo" />
        <Input title="E-MAIL" value={email} onChangeText={setEmail} placeholder="seuemail@dominio.com" keyboardType="email-address" autoCapitalize="none" />
        <Input title="SENHA" value={password} onChangeText={setPassword} placeholder="mínimo 4 caracteres" secureTextEntry />

        {/* Botões */}
        <Button text="CRIAR CONTA" onPress={onCreate} />
        <Button text="VOLTAR" onPress={() => navigation.goBack()} />
        {/*
          Se preferir ir explicitamente para a rota de Login, use:
          onPress={() => navigation.navigate('Login')}
        */}
      </View>
    </KeyboardAvoidingView>
  );
}
