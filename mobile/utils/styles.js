import { COLORS, SHADOWS, SIZES } from "./theme";

export const globalStyles = {
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: SIZES.large,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SIZES.large,
    marginBottom: SIZES.medium,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    fontSize: SIZES.medium,
    color: COLORS.text,
    marginBottom: SIZES.medium,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.small,
  },
  buttonText: {
    color: "#fff",
    fontSize: SIZES.medium,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: SIZES.xxlarge,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: SIZES.small,
  },
  headerSubtitle: {
    fontSize: SIZES.medium,
    color: COLORS.subText,
    marginBottom: SIZES.xxlarge,
  },
  linkText: {
    color: COLORS.primary,
    fontSize: SIZES.medium,
    fontWeight: "600",
    textAlign: "center",
    marginTop: SIZES.large,
  }
};