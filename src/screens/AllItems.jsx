import { View, Text, FlatList, StyleSheet } from 'react-native';

const AllItems = ({ data }) => {
    return (
        <View>
            {/* 2. The Header Row */}
            <View style={styles.headingContainer}>
                <Text style={styles.headingText}>Items</Text>
                <Text style={styles.headingText}>Quantity</Text>
            </View>

            {/* 3. The List */}
            <FlatList
                data={data}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View
                        style={[
                            styles.itemContainer,
                            // Conditional Background Color
                            { backgroundColor: item.stock < 10 ? '#FF5E5E' : '#72C172' }
                        ]}
                    >
                        <Text style={styles.itemText}>{item.name}</Text>
                        <Text style={styles.itemText}>{item.stock} {item.unit}</Text>
                    </View>
                )}
                contentContainerStyle={{ gap: 10 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    headingContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingVertical: 10,
    },
    headingText: {
        fontWeight: '500',
        fontSize: 15,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 7,
    },
    itemText: {
        color: 'white', // White text to contrast with background
        fontSize: 15,
        fontWeight: '400',
    }
});

export default AllItems;