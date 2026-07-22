/**
 * NutriVision LocalStorage State Management
 */

import { DEFAULT_GOALS } from './data.js';

const STORAGE_KEYS = {
  GOALS: 'nutrivision_goals',
  LOGS: 'nutrivision_logs',
  CUSTOM_FOODS: 'nutrivision_custom_foods',
  THEME: 'nutrivision_theme'
};

export class StorageManager {
  // Goals
  static getGoals() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.GOALS);
      return data ? { ...DEFAULT_GOALS, ...JSON.parse(data) } : { ...DEFAULT_GOALS };
    } catch (e) {
      console.error('Failed to parse user goals from localStorage', e);
      return { ...DEFAULT_GOALS };
    }
  }

  static saveGoals(goals) {
    try {
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
    } catch (e) {
      console.error('Failed to save goals to localStorage', e);
    }
  }

  // Daily Meal & Water Logs
  // Schema: { "2026-07-22": { meals: [{ id, mealName, category, calories, protein, carbs, fat, fiber, timestamp, items }], water: 1500 } }
  static getLogs() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LOGS);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      console.error('Failed to parse logs from localStorage', e);
      return {};
    }
  }

  static getLogForDate(dateStr) {
    const logs = this.getLogs();
    if (!logs[dateStr]) {
      return { meals: [], water: 0 };
    }
    return logs[dateStr];
  }

  static addMealToLog(dateStr, meal) {
    const logs = this.getLogs();
    if (!logs[dateStr]) {
      logs[dateStr] = { meals: [], water: 0 };
    }
    logs[dateStr].meals.push({
      ...meal,
      id: meal.id || 'meal_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      timestamp: meal.timestamp || new Date().toISOString()
    });
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
    return logs[dateStr];
  }

  static removeMealFromLog(dateStr, mealId) {
    const logs = this.getLogs();
    if (logs[dateStr] && logs[dateStr].meals) {
      logs[dateStr].meals = logs[dateStr].meals.filter(m => m.id !== mealId);
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
    }
    return logs[dateStr] || { meals: [], water: 0 };
  }

  static updateWaterLog(dateStr, waterMl) {
    const logs = this.getLogs();
    if (!logs[dateStr]) {
      logs[dateStr] = { meals: [], water: 0 };
    }
    logs[dateStr].water = Math.max(0, waterMl);
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
    return logs[dateStr];
  }

  // Custom Foods
  static getCustomFoods() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_FOODS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  static addCustomFood(food) {
    const foods = this.getCustomFoods();
    foods.unshift({
      ...food,
      id: 'custom_' + Date.now()
    });
    localStorage.setItem(STORAGE_KEYS.CUSTOM_FOODS, JSON.stringify(foods));
    return foods;
  }

  // Theme
  static getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  }

  static setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }

  // Helper date formatter
  static getTodayStr() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
}
