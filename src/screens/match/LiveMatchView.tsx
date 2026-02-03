import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import FilterPills from '../../components/FilterPills';

const LiveMatchView = () => {
    const [selectedFilter, setSelectedFilter] = useState('All');
    const filterOptions = ["All", "Turf", "Ground", "Street"];

    return (
        <View style={styles.container}>
            <FilterPills
                options={filterOptions}
                selected={selectedFilter}
                onSelect={setSelectedFilter}
            />

            <View style={styles.content}>
                <Text style={styles.text}>Live Matches - {selectedFilter}</Text>
                <Text style={styles.subtext}>No live matches found for this category.</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: COLORS.text.primary,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtext: {
        color: COLORS.text.secondary,
        fontSize: 14,
    }
});

export default LiveMatchView;
