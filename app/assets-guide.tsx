import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import appData from '../assets/data/app_info.json';
import { font, injectLexendWebFont } from '../theme/typography';
import { colors } from '../theme/colors';

export default function AssetsGuideScreen() {
  useEffect(() => {
    injectLexendWebFont();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Definition Header */}
      <View style={styles.definitionCard}>
        <View style={styles.badgeRow}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>SLIDE 35 REFERENCE</Text>
          </View>
        </View>
        <Text style={styles.defTitle}>What is a Mobile App Asset?</Text>
        <Text style={styles.defBody}>
          A mobile app asset is any file, resource, or visual element that is included
          in a mobile application to support its appearance, functionality, or user experience.
        </Text>
      </View>

      {/* Directory Structure Example */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Typical Expo Project Structure</Text>
        <View style={styles.codeBlock}>
          <Text style={styles.codeLine}>📁 my-app/</Text>
          <Text style={styles.codeLine}>  ├── 📁 assets/</Text>
          <Text style={styles.codeLine}>  │    ├── 🖼️ icon.png</Text>
          <Text style={styles.codeLine}>  │    ├── 🖼️ splash.png</Text>
          <Text style={styles.codeLine}>  │    ├── 🖼️ logo.png</Text>
          <Text style={styles.codeLine}>  │    └── 📁 fonts/</Text>
          <Text style={styles.codeLine}>  │         └── 🔤 Lexend.ttf</Text>
          <Text style={styles.codeLine}>  ├── 📁 app/</Text>
          <Text style={styles.codeLine}>  │    └── 📄 index.tsx</Text>
          <Text style={styles.codeLine}>  └── 📄 package.json</Text>
        </View>
      </View>

      {/* Code Example */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Asset Usage Example in Code</Text>
        <View style={styles.codeSnippetBox}>
          <Text style={styles.snippetText}>
            {`import { Image } from 'react-native';\n\nexport default function App() {\n  return (\n    <Image\n      source={require('./assets/logo.png')}\n      style={{\n        width: 200,\n        height: 200\n      }}\n    />\n  );\n}`}
          </Text>
        </View>
      </View>

      {/* Common Types Table from Slide 35 */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Common Types of Mobile App Assets</Text>
        <Text style={styles.sectionSubtitle}>
          Loaded dynamically from static JSON asset:{' '}
          <Text style={{ fontWeight: '700', color: colors.primary }}>assets/data/app_info.json</Text>
        </Text>

        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeaderRow]}>
            <Text style={[styles.cell, styles.colType, styles.headerCellText]}>Asset Type</Text>
            <Text style={[styles.cell, styles.colExt, styles.headerCellText]}>Examples</Text>
            <Text style={[styles.cell, styles.colPurp, styles.headerCellText]}>Purpose</Text>
          </View>

          {appData.supportedAssetTypes.map((item, index) => (
            <View
              key={item.type}
              style={[styles.tableRow, index % 2 === 1 && styles.rowAlt]}
            >
              <View style={[styles.cell, styles.colType, { flexDirection: 'row', alignItems: 'center', gap: 4 }]}>
                <Ionicons name="document-text-outline" size={14} color={colors.primary} />
                <Text style={styles.typeText}>{item.type}</Text>
              </View>
              <Text style={[styles.cell, styles.colExt, styles.extText]}>{item.extensions}</Text>
              <Text style={[styles.cell, styles.colPurp, styles.purpText]}>{item.purpose}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
    backgroundColor: colors.background,
  },
  definitionCard: {
    backgroundColor: colors.primaryDark,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  badgeRow: {
    marginBottom: 8,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  pillText: {
    fontFamily: font.family,
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  defTitle: {
    fontFamily: font.family,
    fontSize: 20,
    fontWeight: '800',
    color: colors.white,
    marginBottom: 8,
  },
  defBody: {
    fontFamily: font.family,
    fontSize: 14,
    color: '#E2E8F0',
    lineHeight: 20,
  },
  sectionCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontFamily: font.family,
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 12,
  },
  codeBlock: {
    backgroundColor: colors.primaryDark,
    borderRadius: 10,
    padding: 14,
  },
  codeLine: {
    fontFamily: font.family,
    color: '#E2E8F0',
    fontSize: 13,
    lineHeight: 20,
  },
  codeSnippetBox: {
    backgroundColor: colors.primaryDark,
    borderRadius: 10,
    padding: 14,
  },
  snippetText: {
    fontFamily: 'monospace',
    color: '#93C5FD',
    fontSize: 12,
    lineHeight: 18,
  },
  table: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    alignItems: 'center',
  },
  tableHeaderRow: {
    backgroundColor: colors.primarySurface,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryBorder,
  },
  rowAlt: {
    backgroundColor: '#F8FAFC',
  },
  cell: {
    fontFamily: font.family,
    fontSize: 12,
  },
  colType: {
    width: '32%',
  },
  colExt: {
    width: '28%',
  },
  colPurp: {
    width: '40%',
  },
  headerCellText: {
    fontFamily: font.family,
    fontWeight: '700',
    color: colors.primary,
  },
  typeText: {
    fontFamily: font.family,
    fontWeight: '600',
    color: colors.textPrimary,
    fontSize: 12,
  },
  extText: {
    fontFamily: font.family,
    color: colors.textMuted,
    fontSize: 11,
  },
  purpText: {
    fontFamily: font.family,
    color: colors.textSecondary,
    fontSize: 11,
  },
});
