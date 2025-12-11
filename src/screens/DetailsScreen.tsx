import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Appbar, Card, Title, Paragraph, Text } from 'react-native-paper';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../types';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;

const DetailsScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<DetailsScreenRouteProp>();
    const { post } = route.params;

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.BackAction onPress={() => navigation.goBack()} />
                <Appbar.Content title="Detalhes do Post" />
            </Appbar.Header>
            <ScrollView contentContainerStyle={styles.content}>
                <Card style={styles.card}>
                    <Card.Content>
                        <Title style={styles.title}>{post.title}</Title>
                        <Text style={styles.id}>ID: {post.id}</Text>
                        <Paragraph style={styles.body}>{post.body}</Paragraph>
                    </Card.Content>
                </Card>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        padding: 16,
    },
    card: {
        elevation: 4,
        padding: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    id: {
        fontSize: 12,
        color: '#666',
        marginBottom: 16,
    },
    body: {
        fontSize: 16,
        lineHeight: 24,
    },
});

export default DetailsScreen;
