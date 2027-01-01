import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function TaskItem({ task, onToggleStatus }) {
    const isCompleted = task.status === 'Completed';

    return (
        <View style={styles.card}>
            <View style={styles.textWrap}>
                <Text>{task.title}</Text>
                <Text>{task.status}</Text>
            </View>

            <Pressable style={styles.btn} onPress={() => onToggleStatus(task.id)}>
                <Text>{isCompleted ? 'Undo' : 'Complete'}</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        padding: 10,
        marginBottom: 8,
    },
    textWrap: {
        flex: 1,
        marginRight: 10,
    },
    btn: {
        borderWidth: 1,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
});