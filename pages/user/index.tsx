import React from "react";
import { style }  from "./styles";
import { Ionicons } from '@expo/vector-icons';
import { Text, View, Alert, TouchableOpacity } from "react-native";
import { useNavigation, NavigationProp } from '@react-navigation/native';

export default function User() {
    const navigation = useNavigation<NavigationProp<any>>();

    const handleLogout = () => {
        Alert.alert("Logout", "Você saiu da conta.");
        return navigation.reset({ routes: [{ name: 'Login' }] });
    };

    return (
        <View style={style.container}>
            <Text style={style.name}>GERENCIADOR DE TAREFAS </Text>

            {/* Biografia */}
            <Text style={style.bio}>
                O Gerenciador de Tarefas foi desenvolvido para ajudar você a organizar 
                suas atividades do dia a dia de forma simples e eficiente. Com ele, é 
                possível criar novas 
                tarefas, definir prazos, marcar como concluídas, editar informações e
                 excluir aquilo que não for mais necessário.

A interface é direta: na tela inicial você visualiza suas tarefas e pode acessar 
rapidamente as ações de adicionar, editar ou remover. Ao concluir uma atividade,
 basta marcá-la como feita para manter o seu fluxo de trabalho atualizado.

O objetivo é oferecer uma experiência prática para quem precisa ganhar 
produtividade, priorizar o que importa e acompanhar o progresso ao longo 
do dia. Assim, você mantém tudo sob controle — em um só lugar — e reduz 
a chance de esquecer compromissos importantes.
Criado por Daniela Marçal, Patricia Lopes e Rayda Lima, para obtenção de nota
da disciplina de Programação Mobile, ministrado pelo professor Airton Marinho.
Curso de Engenharia de Software - UEPA.
            </Text>

            <TouchableOpacity style={style.logoutButton} onPress={handleLogout}>
    <Ionicons name="exit" style={{ color: 'gray' }} size={40} />
  </TouchableOpacity>
</View>
    );
}
