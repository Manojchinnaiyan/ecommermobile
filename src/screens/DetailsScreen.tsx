import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button, Card} from '@components/index';
import {COLORS, SPACING, FONT_SIZE} from '@constants/index';
import {ms, vs} from '@utils/scaling';
import type {RootStackParamList} from '@apptypes/index';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export const DetailsScreen: React.FC<Props> = ({route, navigation}) => {
  const {id} = route.params;

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={styles.title}>Details Screen</Text>
          <Text style={styles.text}>Item ID: {id}</Text>
          <Text style={styles.description}>
            This is a sample details screen. You can fetch data based on the ID
            parameter and display it here.
          </Text>
        </Card>

        <Button
          title="Go Back"
          variant="outline"
          onPress={() => navigation.goBack()}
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
  content: {
    padding: ms(SPACING.md),
  },
  title: {
    fontSize: ms(FONT_SIZE.xl),
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: vs(SPACING.sm),
  },
  text: {
    fontSize: ms(FONT_SIZE.md),
    color: COLORS.primary,
    marginBottom: vs(SPACING.sm),
  },
  description: {
    fontSize: ms(FONT_SIZE.md),
    color: COLORS.textSecondary,
    lineHeight: ms(22),
  },
  button: {
    marginTop: vs(SPACING.lg),
  },
});
