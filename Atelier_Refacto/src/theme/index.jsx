
import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  dark: '#0F172A',
  text: '#1E293B',
  secondary: '#64748B',
  muted: '#94A3B8',
  background: '#F8FAFC',
  authBackground: '#F1F5F9',
  white: '#FFFFFF',
  border: '#E2E8F0',
  inputBackground: '#F8FAFC',
  activeBackground: '#DCFCE7',
  activeText: '#166534',
  prospectBackground: '#FEF3C7',
  prospectText: '#92400E',
  danger: '#DC2626',
  dangerBackground: '#FEE2E2',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const styles = StyleSheet.create({
  // AUTHENTIFICATION
  authContainer: {
    flex: 1,
    backgroundColor: colors.authBackground,
    justifyContent: 'center',
    padding: 20,
  },
  authCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  logoBadge: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  authTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.dark,
  },
  authSubtitle: {
    fontSize: 14,
    color: colors.secondary,
    marginTop: 4,
    marginBottom: 20,
  },

  // INPUTS ET BOUTONS
  input: {
    backgroundColor: colors.inputBackground,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 14,
    color: colors.dark,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  switchAuthBtn: {
    marginTop: 16,
    alignItems: 'center',
  },
  switchAuthText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },

  // ÉCRANS
  screenContainer: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  screenContent: {
    padding: 16,
  },

  // HEADER
  header: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: '700',
    color: colors.dark,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.secondary,
    marginTop: 4,
  },

  // CARTES
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },

  // KPI
  kpiRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  kpiCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
  },
  kpiValue: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.white,
  },
  kpiLabel: {
    fontSize: 13,
    color: '#E2E8F0',
    marginTop: 2,
  },

  // RECHERCHE
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingLeft: 8,
    fontSize: 15,
  },

  // FILTRES
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  filterChipActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  filterTextActive: {
    color: colors.white,
  },

  // CLIENT
  clientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  clientAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  clientAvatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  clientName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.dark,
  },
  clientCompany: {
    fontSize: 13,
    color: colors.secondary,
    marginTop: 2,
  },
  clientRevenue: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },

  // FAB
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  // DÉTAIL CLIENT
  detailHeader: {
    alignItems: 'center',
    marginVertical: 16,
  },
  detailAvatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailAvatarText: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.white,
  },
  detailName: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.dark,
  },
  detailCompany: {
    fontSize: 15,
    color: colors.secondary,
    marginTop: 2,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.secondary,
    marginBottom: 8,
  },
  detailRow: {
    fontSize: 15,
    color: colors.text,
    marginBottom: 6,
  },
  detailNotes: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },

  // SUPPRESSION
  deleteBtn: {
    backgroundColor: colors.dangerBackground,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  deleteBtnText: {
    color: colors.danger,
    fontWeight: '700',
    fontSize: 15,
  },

  // FORMULAIRE
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },

  // PROFIL
  profileContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
  },
});
