import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import FilterPills from '../../components/FilterPills';

const MyMatchesView = () => {
    const [selectedFilter, setSelectedFilter] = useState('All');

    // (all-default, captained , win . loss, manofthematch , most runs , most wickets, turf, ground, street)
    const filterOptions = [
        "All",
        "Captained",
        "Win",
        "Loss",
        "Man of the Match",
        "Most Runs",
        "Most Wickets",
        "Turf",
        "Ground",
        "Street"
    ];

    return (
        <View style={styles.container}>
            <FilterPills
                options={filterOptions}
                selected={selectedFilter}
                onSelect={setSelectedFilter}
            />

            <View style={styles.content}>
                <Text style={styles.text}>My Matches - {selectedFilter}</Text>
                <Text style={styles.subtext}>No matches found.</Text>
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

export default MyMatchesView;
