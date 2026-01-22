import { View, Text, TextInput, Pressable, StyleSheet, FlatList } from 'react-native';
import { useState } from 'react';

const CreateScreen = ({ data, setData }) => { // Receive props
    const [itemName, setItemName] = useState('');
    const [stockAmount, setStockAmount] = useState('');

    const [isEdit, setIsEdit] = useState(false);          // Are we editing? [1]
    const [editItemId, setEditItemId] = useState(null);   // Which ID are we editing? [2]

    const handleAddItem = () => {
        if (isEdit) {
            // Logic for UPDATING an existing item [2]
            const updatedData = data.map((item) => {
                if (item.id === editItemId) {
                    return { ...item, name: itemName, stock: stockAmount };
                }
                return item;
            });
            setData(updatedData);
            setIsEdit(false); // Turn off edit mode
        } else {
            // Logic for ADDING a new item [3]
            const newItem = {
                id: Date.now(),
                name: itemName,
                stock: stockAmount,
                unit: 'kg'
            };
            setData([...data, newItem]);
        }

        // Clear inputs
        setItemName('');
        setStockAmount('');
    };

    // Logic for DELETING [4]
    const handleDelete = (id) => {
        const filteredData = data.filter((item) => item.id !== id);
        setData(filteredData);
    };

    // Logic for clicking "Edit" button [5]
    const handleEdit = (item) => {
        setIsEdit(true);              // Turn on edit mode
        setItemName(item.name);       // Fill name box
        setStockAmount(item.stock.toString()); // Fill stock box
        setEditItemId(item.id);       // Remember the ID
    };

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Enter item name"
                style={styles.input}
                value={itemName}
                onChangeText={setItemName}
            />
            <TextInput
                placeholder="Enter stock amount"
                style={styles.input}
                value={stockAmount}
                onChangeText={setStockAmount}
                keyboardType="numeric"
            />

            {/* Button Text changes based on mode [6] */}
            <Pressable style={styles.button} onPress={handleAddItem}>
                <Text style={styles.btnText}>{isEdit ? 'Edit Item' : 'Add Item'}</Text>
            </Pressable>

            {/* The List with Edit/Delete Buttons [7, 8] */}
            <View style={{ marginTop: 20 }}>
                <Text style={styles.heading}>All Items</Text>
                <FlatList
                    data={data}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={[styles.itemContainer, { backgroundColor: item.stock < 20 ? '#FF5E5E' : '#72C172' }]}>
                            <View>
                                <Text style={styles.itemText}>{item.name}</Text>
                                <Text style={styles.itemText}>{item.stock} {item.unit}</Text>
                            </View>

                            {/* Edit and Delete Buttons Row [8] */}
                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <Pressable onPress={() => handleEdit(item)}>
                                    <Text style={[styles.itemText, { color: '#ffffff' }]}>Edit</Text>
                                </Pressable>
                                <Pressable onPress={() => handleDelete(item.id)}>
                                    <Text style={styles.itemText}>Delete</Text>
                                </Pressable>
                            </View>
                        </View>
                    )}
                    contentContainerStyle={{ gap: 10, paddingBottom: 50 }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 20,
        gap: 15, // Space between inputs
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 7,
    },
    button: {
        backgroundColor: '#9333ea', // Purple color from course
        padding: 15,
        borderRadius: 7,
        alignItems: 'center',
    },
    btnText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    }
    , heading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        marginTop: 10,
    },
    itemContainer: {
        padding: 15,
        borderRadius: 7,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemText: {
        color: 'white',
        fontWeight: '500',
    }
});

export default CreateScreen;

//