/**
 * API Service for CXXX Mini-App
 * TODO: Replace with real API endpoints
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const apiService = {
  // Get live cryptocurrency prices
  async getLivePrices() {
    try {
      // TODO: Replace with real API call
      // const response = await fetch(`${API_BASE_URL}/prices`);
      // return await response.json();

      // Mock data for development
      return {
        btc: 63421.37,
        eth: 3214.58,
        ts: Date.now()
      };
    } catch (error) {
      console.error('Failed to fetch live prices:', error);
      // Return mock data as fallback
      return {
        btc: 63421.37,
        eth: 3214.58,
        ts: Date.now()
      };
    }
  },

  // Create a new betting round
  async createRound(pick6) {
    try {
      // TODO: Replace with real API call
      // const response = await fetch(`${API_BASE_URL}/rounds`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ pick: pick6 })
      // });
      // return await response.json();

      // Mock response for development
      return {
        roundId: Math.random().toString(36).slice(2),
        startedAt: Date.now()
      };
    } catch (error) {
      console.error('Failed to create round:', error);
      throw error;
    }
  },

  // Cancel current round
  async cancelRound(roundId) {
    try {
      // TODO: Replace with real API call
      // const response = await fetch(`${API_BASE_URL}/rounds/${roundId}/cancel`, {
      //   method: 'POST'
      // });
      // return await response.json();

      // Mock response for development
      return { ok: true };
    } catch (error) {
      console.error('Failed to cancel round:', error);
      throw error;
    }
  },

  // Get last round result
  async getLastResult() {
    try {
      // TODO: Replace with real API call
      // const response = await fetch(`${API_BASE_URL}/results/last`);
      // return await response.json();

      // Mock data for development
      return {
        combo: "421214",
        btc: 65421.14,
        eth: 2214.67,
        at: Date.now() - 1000 * 60 * 40
      };
    } catch (error) {
      console.error('Failed to fetch last result:', error);
      return null;
    }
  },

  // Get user balance (TODO: implement when wallet integration is ready)
  async getUserBalance() {
    try {
      // TODO: Implement wallet balance check
      return { balance: 0, currency: 'USD' };
    } catch (error) {
      console.error('Failed to fetch user balance:', error);
      return { balance: 0, currency: 'USD' };
    }
  }
};
