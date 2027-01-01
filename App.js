import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import TaskItem from "./components/TaskItem";

const MOCK_TASKS_JSON = JSON.stringify([
  { id: '1', title: 'Buy groceries', status: 'Pending' },
  { id: '2', title: 'Walk the dog', status: 'Completed' },
  { id: '3', title: 'Do laundry', status: 'Pending' },
  { id: '4', title: 'Sync with QA on login bug', status: 'Pending' },
]);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchMockTasks = async () => {
  await delay(800);
  return JSON.parse(MOCK_TASKS_JSON);
};
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [inputError, setInputError] = useState('');

  const loadTasks = async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const data = await fetchMockTasks();
      setTasks(data);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = () => {
    const trimmed = newTitle.trim();
    if (!trimmed) {
      setInputError('Task title cannot be empty.');
      return;
    }
    setTasks((prev) => [
      { id: Date.now().toString(), title: trimmed, status: 'Pending' },
      ...prev,
    ]);
    setNewTitle('');
    setInputError('');
  }

  const handleToggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) => task.id === id ?
        { ...task, status: task.status === 'Pending' ? 'Completed' : 'Pending' } : task)
    );
  };
  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Daily Task Tracker</Text>
      <Text>Pending: {pendingCount} | Completed: {completedCount}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a new task..."
          value={newTitle}
          onChangeText={(text) => {
            setNewTitle(text);
            if (inputError) setInputError('');
          }}
        />
        <Pressable style={styles.btn} onPress={handleAddTask}>
          <Text>Add</Text>
        </Pressable>
      </View>
      {inputError ? <Text style={styles.error}>{inputError}</Text> : null}

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text>Loading tasks...</Text>
        </View>
      ) : loadError ? (
        <View style={styles.center}>
          <Text style={styles.error}>{loadError}</Text>
          <Pressable style={styles.btn} onPress={loadTasks}>
            <Text>Retry</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TaskItem task={item} onToggleStatus={handleToggleStatus} />
            )}
          />
          <Pressable
            style={styles.btn}
            onPress={() => setLoadError('Failed to load tasks. Please retry.')}
          >
            <Text>Test Error & Retry</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 8,
  },
  btn: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
});

