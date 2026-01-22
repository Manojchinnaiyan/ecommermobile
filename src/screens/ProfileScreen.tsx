import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {Button, Card} from '@components/index';
import {COLORS, SPACING, FONT_SIZE} from '@constants/index';
import {ms, vs} from '@utils/scaling';
import {useAppStore} from '@store/index';

export const ProfileScreen: React.FC = () => {
  const {user, isDarkMode, toggleDarkMode} = useAppStore();

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Card style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0) || 'U'}
            </Text>
          </View>
          <Text style={styles.name}>{user?.name || 'Guest User'}</Text>
          <Text style={styles.email}>{user?.email || 'guest@example.com'}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Dark Mode</Text>
            <Button
              title={isDarkMode ? 'On' : 'Off'}
              variant={isDarkMode ? 'primary' : 'outline'}
              size="small"
              onPress={toggleDarkMode}
            />
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Account</Text>
          <Button
            title="Edit Profile"
            variant="outline"
            onPress={() => {}}
            style={styles.actionButton}
          />
          <Button
            title="Settings"
            variant="outline"
            onPress={() => {}}
            style={styles.actionButton}
          />
          <Button
            title="Logout"
            variant="secondary"
            onPress={() => {}}
            style={styles.actionButton}
          />
        </Card>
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
    paddingBottom: vs(40),
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: vs(SPACING.md),
  },
  card: {
    marginBottom: vs(SPACING.md),
  },
  avatar: {
    width: ms(80),
    height: ms(80),
    borderRadius: ms(40),
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vs(SPACING.sm),
  },
  avatarText: {
    fontSize: ms(FONT_SIZE.xxxl),
    fontWeight: 'bold',
    color: COLORS.surface,
  },
  name: {
    fontSize: ms(FONT_SIZE.xl),
    fontWeight: '600',
    color: COLORS.text,
  },
  email: {
    fontSize: ms(FONT_SIZE.md),
    color: COLORS.textSecondary,
    marginTop: vs(SPACING.xs),
  },
  sectionTitle: {
    fontSize: ms(FONT_SIZE.lg),
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: vs(SPACING.md),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  label: {
    fontSize: ms(FONT_SIZE.md),
    color: COLORS.text,
  },
  actionButton: {
    width: '100%',
    marginBottom: vs(SPACING.sm),
  },
});
