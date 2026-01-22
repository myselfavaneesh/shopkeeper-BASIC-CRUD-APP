import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useState } from 'react'; // 1. Import useState
import AllItems from './AllItems'; // Import your new screens
import CreateScreen from './CreateScreen';

const HomeScreen = () => {
    const [view, setView] = useState(0); // 2. The Magic Switch (0 is default)

    const [data, setData] = useState([
        { id: 1, name: 'Wheat', stock: 5, unit: 'kg' },
        { id: 2, name: 'Rice', stock: 15, unit: 'kg' },
        { id: 3, name: 'Basmati Rice', stock: 9, unit: 'kg' },
        { id: 4, name: 'Pulse', stock: 50, unit: 'kg' },
        { id: 5, name: 'Corn', stock: 19, unit: 'kg' },
    ]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dashboard</Text>

            {/* Button Row */}
            <View style={styles.buttonContainer}>

                {/* Button 0: All Items */}
                <Pressable
                    // 3. Change style if active (Green if view is 0)
                    style={[styles.button, view === 0 ? { backgroundColor: 'green' } : null]}
                    onPress={() => setView(0)}
                >
                    <Text style={[styles.btnText, view === 0 ? { color: 'white' } : null]}>All Items</Text>
                </Pressable>

                {/* Button 1: Low Stock */}
                <Pressable
                    style={[styles.button, view === 1 ? { backgroundColor: 'green' } : null]}
                    onPress={() => setView(1)}
                >
                    <Text style={[styles.btnText, view === 1 ? { color: 'white' } : null]}>Low Stock</Text>
                </Pressable>

                {/* Button 2: Create */}
                <Pressable
                    style={[styles.button, view === 2 ? { backgroundColor: 'green' } : null]}
                    onPress={() => setView(2)}
                >
                    <Text style={[styles.btnText, view === 2 ? { color: 'white' } : null]}>Create</Text>
                </Pressable>
            </View>

            {/* 4. Conditional Rendering (Show content based on view) */}
            <View style={{ marginTop: 20, flex: 1 }}>
                {view === 0 && <AllItems data={data} />}
                {view === 1 && <AllItems data={data.filter(item => item.stock < 10)} />}
                {/* Note: The course reuses AllItems for "Low Stock" and filters data later [4] */}
                {view === 2 && <CreateScreen data={data} setData={setData} />}
            </View>

        </View>
    );
};

// ... keep your existing styles below ...
const styles = StyleSheet.create({
    // ... use the styles you already wrote ...
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    buttonContainer: { flexDirection: 'row', gap: 10 },
    button: { paddingVertical: 10, paddingHorizontal: 20, borderWidth: 1, borderRadius: 50, borderColor: 'green' },
    btnText: { color: 'green', fontSize: 14 }
});

export default HomeScreen;