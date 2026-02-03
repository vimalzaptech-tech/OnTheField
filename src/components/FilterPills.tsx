import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { COLORS } from '../constants/colors';

interface FilterPillsProps {
    options: string[];
    selected: string;
    onSelect: (option: string) => void;
}

const FilterPills = ({ options, selected, onSelect }: FilterPillsProps) => {
    return (
        <View style={styles.wrapper}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.container}
            >
                {options.map((option) => {
                    const isSelected = selected === option;
                    return (
                        <TouchableOpacity
                            key={option}
                            style={[
                                styles.pill,
                                isSelected ? styles.pillSelected : styles.pillUnselected
                            ]}
                            onPress={() => onSelect(option)}
                        >
                            <Text style={[
                                styles.text,
                                isSelected ? styles.textSelected : styles.textUnselected
                            ]}>
                                {option}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        height: 60,
    },
    container: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        alignItems: 'center',
    },
    pill: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        borderWidth: 1,
    },
    pillSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    pillUnselected: {
        backgroundColor: COLORS.surfaceHighlight,
        borderColor: COLORS.border,
    },
    text: {
        fontSize: 14,
        fontWeight: '600',
    },
    textSelected: {
        color: COLORS.white,
    },
    textUnselected: {
        color: COLORS.text.secondary,
    },
});

export default FilterPills;
