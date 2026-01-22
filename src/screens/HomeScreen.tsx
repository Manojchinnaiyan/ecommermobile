import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button, Card} from '@components/index';
import {COLORS, SPACING, FONT_SIZE} from '@constants/index';
import {ms, vs} from '@utils/scaling';
import type {RootStackParamList} from '@apptypes/index';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({navigation}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Welcome to EcommerceApp</Text>
        <Text style={styles.subtitle}>React Native 0.83.1</Text>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Getting Started</Text>
          <Text style={styles.cardText}>
            Enterprise-grade boilerplate with scalable architecture, state
            management, and optimized performance.
          </Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Enterprise Features</Text>
          <View style={styles.featureList}>
            <Text style={styles.featureItem}>• React Navigation 7</Text>
            <Text style={styles.featureItem}>• Zustand + React Query</Text>
            <Text style={styles.featureItem}>• Reanimated 3 Animations</Text>
            <Text style={styles.featureItem}>• MMKV Fast Storage</Text>
            <Text style={styles.featureItem}>• Responsive Scaling</Text>
            <Text style={styles.featureItem}>• Form Validation (Zod)</Text>
            <Text style={styles.featureItem}>• FlashList for Performance</Text>
          </View>
        </Card>

        <Button
          title="View Details"
          onPress={() => navigation.navigate('Details', {id: '1'})}
          style={styles.button}
          size="large"
        />

        <Button
          title="Go to Profile"
          variant="outline"
          onPress={() => navigation.navigate('Profile')}
          style={styles.button}
          size="large"
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: ms(SPACING.md),
    paddingBottom: vs(40),
  },
  title: {
    fontSize: ms(FONT_SIZE.xxl),
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: vs(SPACING.xs),
  },
  subtitle: {
    fontSize: ms(FONT_SIZE.md),
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: vs(SPACING.lg),
  },
  card: {
    marginBottom: vs(SPACING.md),
  },
  cardTitle: {
    fontSize: ms(FONT_SIZE.lg),
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: vs(SPACING.sm),
  },
  cardText: {
    fontSize: ms(FONT_SIZE.md),
    color: COLORS.textSecondary,
    lineHeight: ms(22),
  },
  featureList: {
    gap: vs(SPACING.xs),
  },
  featureItem: {
    fontSize: ms(FONT_SIZE.md),
    color: COLORS.textSecondary,
    lineHeight: ms(20),
  },
  button: {
    marginTop: vs(SPACING.sm),
  },
});
