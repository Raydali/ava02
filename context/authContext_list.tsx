import React, { createContext, useContext, useEffect, useRef, useState } from "react"; 
import { themas } from "../global/themes";
import { Flag } from "../components/Flag";
import { Input } from "../components/Input";
import { Modalize } from 'react-native-modalize';
import { MaterialIcons, AntDesign } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomDateTimePicker from "../components/CustomDateTimePicker";
import { TouchableOpacity, Text, View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Loading } from "../components/Loading";

export const AuthContextList:any= createContext({});

const flags = [
  { caption: 'urgente',  color: themas.Colors.red },
  { caption: 'opcional', color: themas.Colors.blueLigth }
];

/** Chaves por usuário */
const CURRENT_USER_KEY = '@app02_current_user';
const TASKS_PREFIX     = '@app02_tasks_';

async function getTasksKeyForCurrentUser() {
  try {
    const raw = await AsyncStorage.getItem(CURRENT_USER_KEY);
    const email = raw ? (JSON.parse(raw)?.email || '') : '';
    const safe = String(email).toLowerCase().trim().replace(/[^a-z0-9]/g, '_') || 'guest';
    return `${TASKS_PREFIX}${safe}`;
  } catch {
    return `${TASKS_PREFIX}guest`;
  }
}

export const AuthProviderList = (props) => {
  const modalizeRef = useRef(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFlag, setSelectedFlag] = useState('urgente');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [taskList, setTaskList] = useState([]);
  const [taskListBackup,setTaskListBackup]= useState([]);
  const [item,setItem] = useState(0);
  const [loading,setLoading]= useState(false);

  const onOpen  = () => modalizeRef.current?.open();
  const onClose = () => modalizeRef.current?.close();

  useEffect(() => { loadTasksForCurrentUser(); }, []);

  const handleDateChange = (date) => setSelectedDate(date);
  const handleTimeChange = (date) => setSelectedTime(date);

  /** Carrega apenas a lista do usuário (sem migração de legado) */
  async function loadTasksForCurrentUser() {
    try {
      setLoading(true);
      const key = await getTasksKeyForCurrentUser();
      const raw = await AsyncStorage.getItem(key);
      const list = raw ? JSON.parse(raw) : [];   // ← se não existir, começa vazio
      setTaskList(list);
      setTaskListBackup(list);
    } catch (error) {
      console.log(error);
      setTaskList([]);
      setTaskListBackup([]);
    } finally {
      setLoading(false);
    }
  }

  /** Salva na chave do usuário */
  async function saveTasksForCurrentUser(list: any[]) {
    const key = await getTasksKeyForCurrentUser();
    await AsyncStorage.setItem(key, JSON.stringify(list));
    setTaskList(list);
    setTaskListBackup(list);
  }

  const handleSave = async () => {
    const newItem = {
      item: item !== 0 ? item : Date.now(),
      title,
      description,
      flag: selectedFlag,
      timeLimit: new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
        selectedTime.getHours(),
        selectedTime.getMinutes()
      ).toISOString()
    };
    onClose();

    try {
      setLoading(true);
      const key = await getTasksKeyForCurrentUser();
      const storedData = await AsyncStorage.getItem(key);
      const list = storedData ? JSON.parse(storedData) : [];

      const idx = list.findIndex((t) => t.item === newItem.item);
      if (idx >= 0) list[idx] = newItem; else list.push(newItem);

      await saveTasksForCurrentUser(list);
      setData();
    } catch (error) {
      console.error("Erro ao salvar o item:", error);
      onOpen();
    } finally {
      setLoading(false);
    }
  };

  const filter = (t:string) => {
    if (taskListBackup.length === 0) return;
    const campos = ['title','description'];
    const searchTerm = (t || '').trim().toLowerCase();
    if (searchTerm) {
      const filteredArr = taskListBackup.filter((it) => 
        campos.some((c) => String(it[c] || '').toLowerCase().includes(searchTerm))
      );
      setTaskList(filteredArr);
    } else {
      setTaskList(taskListBackup);
    }
  };

  const handleEdit = async (itemToEdit:PropCard) => {
    setTitle(itemToEdit.title);
    setDescription(itemToEdit.description);
    setSelectedFlag(itemToEdit.flag);
    setItem(itemToEdit.item);

    const timeLimit = new Date(itemToEdit.timeLimit);
    setSelectedDate(timeLimit);
    setSelectedTime(timeLimit);

    onOpen(); 
  };

  const handleDelete = async (itemToDelete) => {
    try {
      setLoading(true);
      const key = await getTasksKeyForCurrentUser();
      const storedData = await AsyncStorage.getItem(key);
      const list = storedData ? JSON.parse(storedData) : [];

      const updated = list.filter(it => it.item !== itemToDelete.item);
      await saveTasksForCurrentUser(updated);
    } catch (error) {
      console.error("Erro ao excluir o item:", error);
    } finally {
      setLoading(false);
    }
  };

  // Mantido por compatibilidade
  async function get_taskList() { await loadTasksForCurrentUser(); }

  const _renderFlags = () => {
    return flags.map((item, index) => (
      <TouchableOpacity key={index} onPress={() => setSelectedFlag(item.caption)}>
        <Flag 
          caption={item.caption}
          color={item.color} 
          selected={item.caption == selectedFlag}
        />
      </TouchableOpacity>
    ));
  };

  const setData = ()=>{
    setTitle('');
    setDescription('');
    setSelectedFlag('urgente');
    setItem(0);
    setSelectedDate(new Date());
    setSelectedTime(new Date());
  };

  const _container = () => {
    return (
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => onClose()}>
              <MaterialIcons name="close" size={30} />
            </TouchableOpacity>
            <Text style={styles.title}>{item != 0?'Editar tarefa':'Criar tarefa'}</Text>
            <TouchableOpacity onPress={handleSave}>
              <AntDesign name="check" size={30} />
            </TouchableOpacity>
          </View>
          <View style={styles.content}>
            <Input 
              title="Título:" 
              labelStyle={styles.label} 
              value={title}
              onChangeText={setTitle}
            />
            <Input 
              title="Descrição:" 
              numberOfLines={5} 
              height={100} 
              multiline 
              labelStyle={styles.label} 
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
            />
            <View style={{ width: '100%', flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity onPress={() => setShowDatePicker(true)}  style={{ width: 200,zIndex:999 }}>
                <Input 
                  title="Data limite:" 
                  labelStyle={styles.label} 
                  editable={false}
                  value={selectedDate.toLocaleDateString()}
                  onPress={() => setShowDatePicker(true)} 
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowDatePicker(true)}   style={{ width: 100 }}>
                <Input 
                  title="Hora limite:" 
                  labelStyle={styles.label} 
                  editable={false}
                  value={selectedTime.toLocaleTimeString()}
                  onPress={() => setShowTimePicker(true)}
                />
              </TouchableOpacity>
            </View>

            <CustomDateTimePicker 
              type='date' 
              onDateChange={handleDateChange} 
              show={showDatePicker} 
              setShow={setShowDatePicker} 
            />
            <CustomDateTimePicker 
              type='time'
              onDateChange={handleTimeChange} 
              show={showTimePicker}
              setShow={setShowTimePicker}
            />

            <View style={styles.containerFlag}>
              <Text style={styles.flag}>Flags:</Text>
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                {_renderFlags()}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  };

  return (
    <AuthContextList.Provider
      value={{
        onOpen,
        taskList,
        handleEdit,
        handleDelete,
        taskListBackup,
        filter,
        refreshTasks: loadTasksForCurrentUser
      }}
    >
      <Loading loading={loading}/>
      {props.children}
      <Modalize ref={modalizeRef} childrenStyle={{ height: 600 }} adjustToContentHeight={true}>
        {_container()}
      </Modalize>
    </AuthContextList.Provider>
  );
};

export const styles = StyleSheet.create({
  container: { width: '100%' },
  header: {
    width: '100%', height: 40, paddingHorizontal: 40,
    flexDirection: 'row', marginTop: 20,
    justifyContent: 'space-between', alignItems: 'center',
  },
  title: { fontSize: 20, fontWeight: 'bold' },
  content: { width: '100%', paddingHorizontal: 20 },
  label: { fontWeight: 'bold', color: '#000' },
  containerFlag: { width: '100%', padding: 10 },
  flag: { fontSize: 14, fontWeight: 'bold' }
});

export const useAuth = () => useContext(AuthContextList);
