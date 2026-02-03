import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Svg, Path, Circle } from 'react-native-svg';
import { COLORS } from '../../constants/colors';

const SearchIcon = ({ color }: { color: string }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <Circle cx="11" cy="11" r="8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M21 21L16.65 16.65" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const AllMatchesView = () => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <View style={styles.inputWrapper}>
                    <SearchIcon color={COLORS.text.secondary} />
                    <TextInput
                        style={styles.input}
                        placeholder="Search matches..."
                        placeholderTextColor={COLORS.text.secondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </View>

            <View style={styles.content}>
                <Text style={styles.text}>All Matches</Text>
                <Text style={styles.subtext}>
                    {searchQuery ? `Searching for "${searchQuery}"...` : "Explore upcoming matches here."}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    searchContainer: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: COLORS.background,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.inputBackground,
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 48,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        color: COLORS.text.primary,
        fontSize: 16,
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

export default AllMatchesView;
