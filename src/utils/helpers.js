/**
 * Utility functions for CXXX Mini-App
 */

// Format helpers
export const pad2 = (n) => (n < 10 ? `0${n}` : String(n));

export const mmss = (ms) => {
  const t = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${pad2(m)}:${pad2(s)}`;
};

// Extract last 3 digits helper
export const last3 = (n) => {
  const v = Math.floor(Math.abs(n) * 100); // avoid floats; cents precision
  return String(v).slice(-3);
};

// Format price with proper localization
export const formatPrice = (price, maximumFractionDigits = 2) => {
  if (!price) return "—";
  return price.toLocaleString(undefined, { maximumFractionDigits });
};

// Generate random 6-digit combo from prices
export const generateComboFromPrices = (btcPrice, ethPrice) => {
  const btcLast3 = last3(btcPrice);
  const ethLast3 = last3(ethPrice);
  return btcLast3 + ethLast3;
};

// Check if user won
export const checkWin = (userPick, winningCombo) => {
  return userPick === winningCombo;
};

// Telegram WebApp utilities
export const telegramUtils = {
  isInTelegram: () => {
    return window?.Telegram?.WebApp ? true : false;
  },

  initTelegram: () => {
    if (telegramUtils.isInTelegram()) {
      try {
        window.Telegram.WebApp.ready();
        window.Telegram.WebApp.expand();
        return true;
      } catch (error) {
        console.warn('Telegram WebApp initialization failed:', error);
        return false;
      }
    }
    return false;
  },

  getTelegramUser: () => {
    if (telegramUtils.isInTelegram()) {
      return window.Telegram.WebApp.initDataUnsafe?.user;
    }
    return null;
  }
};
