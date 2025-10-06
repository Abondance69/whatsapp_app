import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
} from '@react-navigation/native';

export const WhatsAppColors = {
  primary: '#25D366',
  background: '#003d26ff',
  card: '#1F2C34',
  text: '#E9EDEF',
  border: '#222D32',
  tabInactive: '#8696A0',
  tabActive: '#25D366',
};

export const DarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    primary: WhatsAppColors.primary,
    background: WhatsAppColors.background,
    card: WhatsAppColors.card,
    text: WhatsAppColors.text,
    border: WhatsAppColors.border,
    notification: WhatsAppColors.primary,
  },
};

export const LightTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: WhatsAppColors.primary,
    background: '#FFFFFF',
    card: '#FFFFFF',
    text: '#000000',
    border: '#ddd',
    notification: WhatsAppColors.primary,
  },
};
