/**
 * NutriVision Application Controller
 */

import { StorageManager } from './storage.js';
import { ScannerEngine } from './scanner.js';
import { AnalyticsEngine } from './analytics.js';
import { PRESET_MEALS, FOOD_DATABASE, generateAICoachAdvice } from './data.js';

class NutriVisionApp {
  constructor() {
    this.scanner = new ScannerEngine();
    this.currentDate = StorageManager.getTodayStr();
    this.currentScanResult = null;
    this.userGoals = StorageManager.getGoals();
    this.activeTab = 'scanner';
    this.chatHistory = [];

    this.initDOMReferences();
    this.bindEvents();
    this.initTheme();
    this.renderActiveView();
    this.renderHeaderProgress();
  }

  initDOMReferences() {
    // Navigation
    this.navTabs = document.querySelectorAll('.nav-tab');
    this.views = document.querySelectorAll('.view-section');

    // Theme Switcher
    this.themeToggleBtn = document.getElementById('theme-toggle-btn');

    // Date Navigation
    this.dateDisplay = document.getElementById('date-display');
    this.prevDateBtn = document.getElementById('prev-date-btn');
    this.nextDateBtn = document.getElementById('next-date-btn');
    this.todayBtn = document.getElementById('today-btn');

    // Scanner UI
    this.webcamVideo = document.getElementById('webcam-video');
    this.webcamCanvas = document.getElementById('webcam-canvas');
    this.startCameraBtn = document.getElementById('start-camera-btn');
    this.snapCameraBtn = document.getElementById('snap-camera-btn');
    this.cancelCameraBtn = document.getElementById('cancel-camera-btn');
    this.cameraContainer = document.getElementById('camera-stream-container');
    this.dropzone = document.getElementById('file-dropzone');
    this.fileInput = document.getElementById('file-input');
    this.presetGrid = document.getElementById('preset-grid');
    this.scanRadar = document.getElementById('scan-radar');
    this.scanResultsCard = document.getElementById('scan-results-card');

    // Scan Results Elements
    this.scanTitle = document.getElementById('scan-meal-title');
    this.scanImage = document.getElementById('scan-meal-image');
    this.scanGradeBadge = document.getElementById('scan-grade-badge');
    this.scanCalories = document.getElementById('scan-calories');
    this.scanProtein = document.getElementById('scan-protein');
    this.scanCarbs = document.getElementById('scan-carbs');
    this.scanFat = document.getElementById('scan-fat');
    this.scanFiber = document.getElementById('scan-fiber');
    this.scanConfidence = document.getElementById('scan-confidence');
    this.scanSummary = document.getElementById('scan-summary');
    this.scanIngredientsList = document.getElementById('scan-ingredients-list');
    this.scanInsightsList = document.getElementById('scan-insights-list');
    this.logMealCategorySelect = document.getElementById('log-meal-category-select');
    this.logScanBtn = document.getElementById('log-scan-to-log-btn');

    // Barcode Search
    this.barcodeInput = document.getElementById('barcode-input');
    this.barcodeSearchBtn = document.getElementById('barcode-search-btn');

    // Meal Log UI
    this.logMealList = document.getElementById('log-meal-list');
    this.waterCurrentEl = document.getElementById('water-current-display');
    this.waterTargetEl = document.getElementById('water-target-display');
    this.waterProgressBar = document.getElementById('water-progress-bar');
    this.addWater250Btn = document.getElementById('add-water-250-btn');
    this.addWater500Btn = document.getElementById('add-water-500-btn');
    this.openCustomFoodModalBtn = document.getElementById('open-custom-food-modal-btn');

    // Analytics SVG Elements
    this.trendSvg = document.getElementById('trend-chart-svg');
    this.macroDonutSvg = document.getElementById('macro-donut-svg');
    this.exportCsvBtn = document.getElementById('export-csv-btn');
    this.exportJsonBtn = document.getElementById('export-json-btn');

    // Goals & Settings Form
    this.goalsForm = document.getElementById('goals-form');

    // Modals
    this.customFoodModal = document.getElementById('custom-food-modal');
    this.closeCustomFoodModalBtn = document.getElementById('close-custom-modal-btn');
    this.customFoodForm = document.getElementById('custom-food-form');

    // Toasts Container
    this.toastContainer = document.getElementById('toast-container');
  }

  bindEvents() {
    // Navigation Tabs
    this.navTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetView = tab.dataset.view;
        this.switchTab(targetView);
      });
    });

    // Theme Switcher
    if (this.themeToggleBtn) {
      this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Date Switcher
    if (this.prevDateBtn) this.prevDateBtn.addEventListener('click', () => this.changeDate(-1));
    if (this.nextDateBtn) this.nextDateBtn.addEventListener('click', () => this.changeDate(1));
    if (this.todayBtn) this.todayBtn.addEventListener('click', () => {
      this.currentDate = StorageManager.getTodayStr();
      this.updateDateDisplay();
      this.renderActiveView();
    });

    // Camera Actions
    if (this.startCameraBtn) {
      this.startCameraBtn.addEventListener('click', async () => {
        const res = await this.scanner.startCamera(this.webcamVideo, this.webcamCanvas);
        if (res.success) {
          this.cameraContainer.classList.remove('hidden');
          this.startCameraBtn.classList.add('hidden');
        } else {
          this.showToast(res.error, 'error');
        }
      });
    }

    if (this.snapCameraBtn) {
      this.snapCameraBtn.addEventListener('click', async () => {
        const dataUrl = this.scanner.takeSnapshot();
        if (dataUrl) {
          this.cameraContainer.classList.add('hidden');
          this.startCameraBtn.classList.remove('hidden');
          await this.processImageScan(dataUrl, 'Captured Photo');
        }
      });
    }

    if (this.cancelCameraBtn) {
      this.cancelCameraBtn.addEventListener('click', () => {
        this.scanner.stopCamera();
        this.cameraContainer.classList.add('hidden');
        this.startCameraBtn.classList.remove('hidden');
      });
    }

    // Drag & Drop File Upload
    if (this.dropzone) {
      this.dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        this.dropzone.classList.add('drag-active');
      });

      this.dropzone.addEventListener('dragleave', () => {
        this.dropzone.classList.remove('drag-active');
      });

      this.dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        this.dropzone.classList.remove('drag-active');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
          this.handleImageFile(file);
        }
      });

      this.dropzone.addEventListener('click', (e) => {
        if (e.target.closest('#start-camera-btn')) return;
        this.fileInput.click();
      });
    }

    if (this.fileInput) {
      this.fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) this.handleImageFile(file);
      });
    }

    // Render Presets
    this.renderPresets();

    // Barcode Lookup
    if (this.barcodeSearchBtn) {
      this.barcodeSearchBtn.addEventListener('click', () => this.handleBarcodeSearch());
    }
    if (this.barcodeInput) {
      this.barcodeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.handleBarcodeSearch();
      });
    }

    // Log Meal Button from Scanner
    if (this.logScanBtn) {
      this.logScanBtn.addEventListener('click', () => this.logCurrentScan());
    }

    // Water Tracking Buttons
    if (this.addWater250Btn) {
      this.addWater250Btn.addEventListener('click', () => this.addWater(250));
    }
    if (this.addWater500Btn) {
      this.addWater500Btn.addEventListener('click', () => this.addWater(500));
    }

    // Custom Food Modal
    if (this.openCustomFoodModalBtn) {
      this.openCustomFoodModalBtn.addEventListener('click', () => {
        this.customFoodModal.classList.add('active');
      });
    }
    if (this.closeCustomFoodModalBtn) {
      this.closeCustomFoodModalBtn.addEventListener('click', () => {
        this.customFoodModal.classList.remove('active');
      });
    }
    if (this.customFoodForm) {
      this.customFoodForm.addEventListener('submit', (e) => this.handleCustomFoodSubmit(e));
    }

    // Export Action Handlers
    if (this.exportCsvBtn) {
      this.exportCsvBtn.addEventListener('click', () => {
        const logs = StorageManager.getLogs();
        AnalyticsEngine.exportCSV(logs);
        this.showToast('CSV export downloaded successfully!');
      });
    }
    if (this.exportJsonBtn) {
      this.exportJsonBtn.addEventListener('click', () => {
        const logs = StorageManager.getLogs();
        AnalyticsEngine.exportJSON(logs, this.userGoals);
        this.showToast('JSON backup exported!');
      });
    }

    // Goals Form Submit
    if (this.goalsForm) {
      this.goalsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(this.goalsForm);
        this.userGoals = {
          calorieTarget: parseInt(formData.get('calorieTarget')) || 2000,
          proteinTarget: parseInt(formData.get('proteinTarget')) || 150,
          carbsTarget: parseInt(formData.get('carbsTarget')) || 225,
          fatTarget: parseInt(formData.get('fatTarget')) || 65,
          fiberTarget: parseInt(formData.get('fiberTarget')) || 30,
          waterTarget: parseInt(formData.get('waterTarget')) || 2500,
          primaryGoal: formData.get('primaryGoal') || 'muscle_gain',
          apiKey: formData.get('apiKey') || ''
        };
        StorageManager.saveGoals(this.userGoals);
        this.showToast('Nutrition goals & settings updated!');
        this.renderHeaderProgress();
        this.renderActiveView();
      });
    }
  }

  // Navigation Logic
  switchTab(viewId) {
    this.activeTab = viewId;
    this.navTabs.forEach(tab => {
      if (tab.dataset.view === viewId) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    this.views.forEach(view => {
      if (view.id === `view-${viewId}`) {
        view.classList.remove('hidden');
      } else {
        view.classList.add('hidden');
      }
    });

    this.renderActiveView();
  }

  // Date Navigator
  changeDate(days) {
    const d = new Date(this.currentDate);
    d.setDate(d.getDate() + days);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    this.currentDate = `${yyyy}-${mm}-${dd}`;
    this.updateDateDisplay();
    this.renderActiveView();
  }

  updateDateDisplay() {
    if (!this.dateDisplay) return;
    const today = StorageManager.getTodayStr();
    if (this.currentDate === today) {
      this.dateDisplay.textContent = 'Today';
    } else {
      const d = new Date(this.currentDate + 'T00:00:00');
      this.dateDisplay.textContent = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  }

  // Active View Renderer
  renderActiveView() {
    this.updateDateDisplay();
    this.renderHeaderProgress();

    if (this.activeTab === 'log') {
      this.renderMealLog();
    } else if (this.activeTab === 'analytics') {
      this.renderAnalytics();
    } else if (this.activeTab === 'coach') {
      this.renderAICoach();
    } else if (this.activeTab === 'goals') {
      this.populateGoalsForm();
    }
  }

  // Presets Grid Renderer
  renderPresets() {
    if (!this.presetGrid) return;
    this.presetGrid.innerHTML = PRESET_MEALS.map(preset => `
      <button type="button" class="preset-card group" data-id="${preset.id}">
        <div class="relative w-full aspect-[16/9.5] overflow-hidden bg-slate-950">
          <img src="${preset.imageUrl}" alt="${preset.mealName}" loading="lazy" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          <div class="absolute bottom-1.5 left-1.5 right-1.5 flex justify-between items-center text-[10px] font-mono font-semibold">
            <span class="px-1.5 py-0.5 rounded bg-black/70 text-teal-400 border border-teal-500/20">${preset.totalCalories} kcal</span>
            <span class="px-1.5 py-0.5 rounded bg-black/70 text-slate-200">${preset.healthRating}</span>
          </div>
        </div>
        <div class="p-2.5 flex-1 flex flex-col justify-between">
          <h4 class="text-xs font-semibold text-slate-200 line-clamp-1 group-hover:text-teal-400 transition-colors">${preset.mealName}</h4>
          <div class="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
            <span>P: ${preset.macros.protein}g</span>
            <span>C: ${preset.macros.carbs}g</span>
            <span>F: ${preset.macros.fats}g</span>
          </div>
        </div>
      </button>
    `).join('');

    this.presetGrid.querySelectorAll('.preset-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const preset = PRESET_MEALS.find(p => p.id === id);
        if (preset) {
          this.processPresetScan(preset);
        }
      });
    });
  }

  // Image File Upload Handler
  handleImageFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.processImageScan(e.target.result, file.name);
    };
    reader.readAsDataURL(file);
  }

  async processPresetScan(preset) {
    await this.processImageScan(preset.imageUrl, preset.mealName);
  }

  async processImageScan(imageDataUrl, filename) {
    if (this.scanRadar) this.scanRadar.classList.remove('hidden');

    try {
      const result = await this.scanner.analyzeFoodImage(imageDataUrl, filename, this.userGoals.apiKey);
      this.currentScanResult = result;
      this.renderScanResult(result);
      this.showToast('Vision AI scan completed!');
    } catch (e) {
      console.error(e);
      this.showToast('Scanning failed. Please try again.', 'error');
    } finally {
      if (this.scanRadar) this.scanRadar.classList.add('hidden');
    }
  }

  renderScanResult(scan) {
    if (!this.scanResultsCard) return;
    this.scanResultsCard.classList.remove('hidden');

    this.scanTitle.textContent = scan.mealName;
    this.scanImage.src = scan.imageUrl;
    this.scanCalories.textContent = `${scan.totalCalories} kcal`;
    this.scanProtein.textContent = `${scan.macros.protein}g`;
    this.scanCarbs.textContent = `${scan.macros.carbs}g`;
    this.scanFat.textContent = `${scan.macros.fats}g`;
    this.scanFiber.textContent = `${scan.macros.fiber || 0}g`;
    this.scanConfidence.textContent = `${scan.confidence}% Confidence`;
    this.scanSummary.textContent = scan.summary;

    // Health Grade Badge Styling
    this.scanGradeBadge.textContent = `${scan.healthRating} Grade (${scan.healthScore || 90}/100)`;
    this.scanGradeBadge.className = `badge-grade badge-grade-${scan.healthRating[0]}`;

    // Render Ingredients with Interactive Portion Adjusters
    if (scan.items && scan.items.length > 0) {
      this.scanIngredientsList.innerHTML = scan.items.map((item, idx) => `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between p-2 px-3 rounded-xl bg-slate-900/60 border border-slate-800 gap-2">
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <span class="font-semibold text-sm text-slate-200">${item.name}</span>
              <span class="text-xs text-slate-400 font-mono">(${item.portion})</span>
            </div>
            <div class="text-xs text-slate-400 font-mono mt-0.5">
              ${item.calories} kcal | P: ${item.macros.protein}g | C: ${item.macros.carbs}g | F: ${item.macros.fats}g
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-slate-400 font-mono">Portion:</span>
            <button type="button" class="portion-btn text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 font-semibold" data-idx="${idx}" data-scale="0.5">0.5x</button>
            <button type="button" class="portion-btn text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 font-semibold" data-idx="${idx}" data-scale="1.0">1.0x</button>
            <button type="button" class="portion-btn text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 font-semibold" data-idx="${idx}" data-scale="1.5">1.5x</button>
          </div>
        </div>
      `).join('');

      this.scanIngredientsList.querySelectorAll('.portion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.idx);
          const scale = parseFloat(btn.dataset.scale);
          this.currentScanResult = this.scanner.recalculateScan(this.currentScanResult, idx, scale);
          this.renderScanResult(this.currentScanResult);
        });
      });
    }

    // Render Insights
    if (scan.insights) {
      this.scanInsightsList.innerHTML = scan.insights.map(insight => `
        <li class="flex items-start gap-2 text-xs text-slate-300">
          <span class="text-teal-400 font-bold">•</span>
          <span>${insight}</span>
        </li>
      `).join('');
    }

    // Scroll to results
    this.scanResultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  handleBarcodeSearch() {
    const code = this.barcodeInput.value.trim();
    if (!code) return;

    const res = this.scanner.lookupBarcode(code);
    if (res.success) {
      const food = res.food;
      const scanObj = {
        id: 'scan_barcode_' + Date.now(),
        mealName: `${food.name} (${food.brand})`,
        imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80',
        totalCalories: food.calories,
        macros: { protein: food.protein, carbs: food.carbs, fats: food.fats, fiber: food.fiber || 0 },
        confidence: 99,
        healthRating: 'A',
        healthScore: 92,
        summary: `Verified packaged barcode item (${food.brand} - ${food.serving}).`,
        items: [
          { name: food.name, portion: food.serving, calories: food.calories, macros: { protein: food.protein, carbs: food.carbs, fats: food.fats, fiber: food.fiber || 0 } }
        ],
        insights: [
          'Barcode verified against package manufacturer database.',
          'Portion metadata reflects single standard serving size.'
        ]
      };
      this.currentScanResult = scanObj;
      this.renderScanResult(scanObj);
      this.showToast(`Found "${food.name}" via Barcode lookup!`);
    } else {
      this.showToast(res.message, 'error');
    }
  }

  logCurrentScan() {
    if (!this.currentScanResult) return;
    const category = this.logMealCategorySelect ? this.logMealCategorySelect.value : 'Breakfast';

    const mealToLog = {
      mealName: this.currentScanResult.mealName,
      category,
      calories: this.currentScanResult.totalCalories,
      protein: this.currentScanResult.macros.protein,
      carbs: this.currentScanResult.macros.carbs,
      fat: this.currentScanResult.macros.fats,
      fiber: this.currentScanResult.macros.fiber || 0,
      imageUrl: this.currentScanResult.imageUrl,
      items: this.currentScanResult.items
    };

    StorageManager.addMealToLog(this.currentDate, mealToLog);
    this.showToast(`Logged "${mealToLog.mealName}" to ${category}!`);
    this.renderHeaderProgress();
  }

  // Render Meal Log View
  renderMealLog() {
    if (!this.logMealList) return;
    const logData = StorageManager.getLogForDate(this.currentDate);
    const meals = logData.meals || [];

    if (meals.length === 0) {
      this.logMealList.innerHTML = `
        <div class="p-8 text-center glass-card">
          <p class="text-sm text-slate-400 font-medium">No meals logged for ${this.currentDate === StorageManager.getTodayStr() ? 'today' : this.currentDate}.</p>
          <p class="text-xs text-slate-500 mt-1">Use the AI Scanner or Custom Food creator to add your first meal!</p>
        </div>
      `;
    } else {
      const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
      let html = '';

      categories.forEach(cat => {
        const catMeals = meals.filter(m => (m.category || 'Breakfast') === cat);
        if (catMeals.length > 0) {
          const catCalories = catMeals.reduce((acc, m) => acc + (m.calories || 0), 0);
          html += `
            <div class="flex flex-col gap-3">
              <div class="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 class="font-bold text-sm text-teal-400 uppercase tracking-wider">${cat}</h3>
                <span class="text-xs font-mono font-semibold text-slate-400">${catCalories} kcal</span>
              </div>
              <div class="grid gap-3">
                ${catMeals.map(m => `
                  <div class="flex items-center justify-between p-3.5 rounded-xl glass-card border border-slate-800 hover:border-slate-700">
                    <div class="flex items-center gap-3">
                      <img src="${m.imageUrl || 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=200&auto=format&fit=crop&q=80'}" alt="${m.mealName}" class="w-12 h-12 rounded-lg object-cover border border-slate-700 shrink-0" />
                      <div>
                        <h4 class="text-sm font-semibold text-slate-200 line-clamp-1">${m.mealName}</h4>
                        <div class="text-xs text-slate-400 font-mono mt-0.5">
                          ${m.calories} kcal | P: ${m.protein}g | C: ${m.carbs}g | F: ${m.fat}g
                        </div>
                      </div>
                    </div>
                    <button type="button" class="delete-meal-btn text-xs text-rose-400 hover:text-rose-300 p-2 rounded-lg hover:bg-rose-500/10 transition-colors" data-id="${m.id}">
                      Delete
                    </button>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }
      });

      this.logMealList.innerHTML = html;

      this.logMealList.querySelectorAll('.delete-meal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          StorageManager.removeMealFromLog(this.currentDate, id);
          this.showToast('Meal removed from log.');
          this.renderMealLog();
          this.renderHeaderProgress();
        });
      });
    }

    // Render Water Progress
    if (this.waterCurrentEl && this.waterTargetEl) {
      const waterMl = logData.water || 0;
      this.waterCurrentEl.textContent = `${waterMl} ml`;
      this.waterTargetEl.textContent = `/ ${this.userGoals.waterTarget} ml`;
      const waterPct = Math.min(100, Math.round((waterMl / this.userGoals.waterTarget) * 100));
      if (this.waterProgressBar) {
        this.waterProgressBar.style.width = `${waterPct}%`;
      }
    }
  }

  addWater(amountMl) {
    const logData = StorageManager.getLogForDate(this.currentDate);
    const newTotal = (logData.water || 0) + amountMl;
    StorageManager.updateWaterLog(this.currentDate, newTotal);
    this.showToast(`Added +${amountMl}ml water!`);
    this.renderMealLog();
  }

  handleCustomFoodSubmit(e) {
    e.preventDefault();
    const formData = new FormData(this.customFoodForm);

    const food = {
      mealName: formData.get('mealName') || 'Custom Item',
      category: formData.get('category') || 'Snack',
      calories: parseInt(formData.get('calories')) || 0,
      protein: parseFloat(formData.get('protein')) || 0,
      carbs: parseFloat(formData.get('carbs')) || 0,
      fat: parseFloat(formData.get('fat')) || 0,
      fiber: parseFloat(formData.get('fiber')) || 0
    };

    StorageManager.addMealToLog(this.currentDate, food);
    StorageManager.addCustomFood(food);

    this.customFoodModal.classList.remove('active');
    this.customFoodForm.reset();
    this.showToast(`Logged custom food "${food.mealName}"!`);
    this.renderMealLog();
    this.renderHeaderProgress();
  }

  // Analytics Renderer
  renderAnalytics() {
    const logs = StorageManager.getLogs();
    const todayLog = StorageManager.getLogForDate(this.currentDate);

    // Calculate current day totals
    const totals = (todayLog.meals || []).reduce((acc, m) => ({
      calories: acc.calories + (m.calories || 0),
      protein: acc.protein + (m.protein || 0),
      carbs: acc.carbs + (m.carbs || 0),
      fat: acc.fat + (m.fat || 0),
      fiber: acc.fiber + (m.fiber || 0)
    }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });

    AnalyticsEngine.renderCalorieTrendChart(this.trendSvg, logs, this.userGoals);
    AnalyticsEngine.renderMacroDonutChart(this.macroDonutSvg, totals);
  }

  // AI Coach View Renderer
  renderAICoach() {
    const coachContainer = document.getElementById('ai-coach-content');
    if (!coachContainer) return;

    const todayLog = StorageManager.getLogForDate(this.currentDate);
    const totals = (todayLog.meals || []).reduce((acc, m) => ({
      calories: acc.calories + (m.calories || 0),
      protein: acc.protein + (m.protein || 0),
      carbs: acc.carbs + (m.carbs || 0),
      fat: acc.fat + (m.fat || 0),
      fiber: acc.fiber + (m.fiber || 0),
      water: todayLog.water || 0
    }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, water: todayLog.water || 0 });

    const advice = generateAICoachAdvice(totals, this.userGoals);

    // Initialize Chat History if empty
    if (!this.chatHistory || this.chatHistory.length === 0) {
      this.chatHistory = [
        {
          sender: 'bot',
          text: `Hello! I'm your NutriVision AI Assistant 🤖. I've analyzed your goal (**${this.userGoals.primaryGoal.replace('_', ' ').toUpperCase()}**: ${this.userGoals.calorieTarget} kcal, ${this.userGoals.proteinTarget}g Protein). How can I assist your diet today?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
    }

    coachContainer.innerHTML = `
      <div class="grid lg:grid-cols-3 gap-6">
        
        <!-- Left Side: Performance Insights & Swaps -->
        <div class="lg:col-span-1 glass-card p-5 flex flex-col gap-5">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-300 text-xl shadow-lg shadow-teal-500/10">
              📊
            </div>
            <div>
              <h3 class="font-bold text-sm text-slate-100">Daily Diet Audit</h3>
              <p class="text-xs text-slate-400">Target: ${this.userGoals.primaryGoal.replace('_', ' ').toUpperCase()}</p>
            </div>
          </div>

          <div class="flex flex-col gap-2.5">
            <h4 class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Performance Insights</h4>
            ${advice.tips.map(tip => `
              <div class="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-xs text-slate-200">
                ${tip}
              </div>
            `).join('')}
          </div>

          <div class="flex flex-col gap-2.5">
            <h4 class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Recommended Swaps</h4>
            <div class="flex flex-col gap-2">
              ${advice.suggestions.map(s => `
                <div class="p-3 rounded-xl bg-slate-900/70 border border-teal-500/20 flex flex-col gap-1">
                  <div class="flex justify-between items-center">
                    <span class="font-bold text-xs text-teal-300">${s.title}</span>
                    <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">${s.target}</span>
                  </div>
                  <p class="text-xs text-slate-300">${s.detail}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right Side: Interactive AI Bot Chat -->
        <div class="lg:col-span-2 glass-card p-5 flex flex-col gap-4">
          
          <!-- Bot Header -->
          <div class="flex justify-between items-center border-b border-slate-800 pb-3">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center text-slate-950 font-bold text-base shadow-lg shadow-teal-500/20">
                🤖
              </div>
              <div>
                <h3 class="font-bold text-sm text-slate-100 flex items-center gap-2">
                  <span>NutriVision AI Bot</span>
                  <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </h3>
                <p class="text-[11px] text-slate-400">Interactive Assistant • Ready to Answer</p>
              </div>
            </div>

            <button type="button" id="clear-chat-btn" class="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs rounded-lg border border-slate-800 transition-colors">
              Clear Chat
            </button>
          </div>

          <!-- Quick Suggestion Chips -->
          <div class="flex flex-wrap gap-2">
            <button type="button" class="quick-chip px-3 py-1.5 rounded-full bg-slate-900 hover:bg-teal-500/20 text-slate-300 hover:text-teal-300 border border-slate-800 hover:border-teal-500/30 text-xs font-semibold transition-all">
              🏋️ Post-Workout Meal
            </button>
            <button type="button" class="quick-chip px-3 py-1.5 rounded-full bg-slate-900 hover:bg-teal-500/20 text-slate-300 hover:text-teal-300 border border-slate-800 hover:border-teal-500/30 text-xs font-semibold transition-all">
              🥑 High Protein Snack
            </button>
            <button type="button" class="quick-chip px-3 py-1.5 rounded-full bg-slate-900 hover:bg-teal-500/20 text-slate-300 hover:text-teal-300 border border-slate-800 hover:border-teal-500/30 text-xs font-semibold transition-all">
              🥗 How to hit 150g Protein?
            </button>
            <button type="button" class="quick-chip px-3 py-1.5 rounded-full bg-slate-900 hover:bg-teal-500/20 text-slate-300 hover:text-teal-300 border border-slate-800 hover:border-teal-500/30 text-xs font-semibold transition-all">
              🔥 Calorie Deficit Tips
            </button>
          </div>

          <!-- Chat Scroll Container -->
          <div id="ai-bot-messages" class="h-[340px] overflow-y-auto flex flex-col gap-3 p-4 bg-slate-950/60 rounded-xl border border-slate-800">
            <!-- Messages rendered dynamically -->
          </div>

          <!-- Input Bar -->
          <form id="ai-bot-form" class="flex gap-2">
            <input type="text" id="ai-bot-input" placeholder="Ask AI Bot about meals, macros, recipes, or workout fuel..." class="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-teal-500" required />
            <button type="submit" class="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-teal-500/20 transition-all flex items-center gap-1">
              <span>Send</span> <span>🚀</span>
            </button>
          </form>

        </div>
      </div>
    `;

    this.renderChatMessages();

    // Bind Chat Form & Quick Chips
    const botForm = coachContainer.querySelector('#ai-bot-form');
    const botInput = coachContainer.querySelector('#ai-bot-input');
    const clearBtn = coachContainer.querySelector('#clear-chat-btn');

    if (botForm && botInput) {
      botForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = botInput.value.trim();
        if (text) {
          this.handleSendMessage(text, totals);
          botInput.value = '';
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        this.chatHistory = [];
        this.renderAICoach();
      });
    }

    coachContainer.querySelectorAll('.quick-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const text = chip.textContent.replace(/^[^\w]+/, '').trim();
        this.handleSendMessage(text, totals);
      });
    });
  }

  renderChatMessages() {
    const msgContainer = document.getElementById('ai-bot-messages');
    if (!msgContainer) return;

    msgContainer.innerHTML = this.chatHistory.map(msg => {
      if (msg.sender === 'user') {
        return `
          <div class="self-end max-w-[80%] flex flex-col items-end">
            <div class="bg-teal-500 text-slate-950 font-semibold px-4 py-2.5 rounded-2xl rounded-tr-none text-xs shadow-md">
              ${msg.text}
            </div>
            <span class="text-[10px] font-mono text-slate-500 mt-1">${msg.timestamp}</span>
          </div>
        `;
      } else {
        return `
          <div class="self-start max-w-[88%] flex flex-col items-start">
            <div class="bg-slate-900 border border-slate-800 text-slate-200 px-4 py-3 rounded-2xl rounded-tl-none text-xs leading-relaxed shadow-md flex gap-2.5">
              <span class="text-base shrink-0">🤖</span>
              <div>${msg.text.replace(/\n/g, '<br>')}</div>
            </div>
            <span class="text-[10px] font-mono text-slate-500 mt-1 ml-9">${msg.timestamp}</span>
          </div>
        `;
      }
    }).join('');

    msgContainer.scrollTop = msgContainer.scrollHeight;
  }

  handleSendMessage(userText, totals) {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Push User Message
    this.chatHistory.push({
      sender: 'user',
      text: userText,
      timestamp: time
    });

    this.renderChatMessages();

    // Show Typing Indicator
    const msgContainer = document.getElementById('ai-bot-messages');
    if (msgContainer) {
      const typingEl = document.createElement('div');
      typingEl.id = 'ai-bot-typing';
      typingEl.className = 'self-start text-xs font-mono text-teal-400 italic animate-pulse flex items-center gap-2 p-2';
      typingEl.innerHTML = '<span>🤖 AI Bot is thinking...</span>';
      msgContainer.appendChild(typingEl);
      msgContainer.scrollTop = msgContainer.scrollHeight;
    }

    // Generate Response after 500ms
    setTimeout(() => {
      const typingEl = document.getElementById('ai-bot-typing');
      if (typingEl) typingEl.remove();

      const botReply = this.generateAIBotResponse(userText, totals);
      this.chatHistory.push({
        sender: 'bot',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });

      this.renderChatMessages();
    }, 550);
  }

  generateAIBotResponse(query, totals) {
    const q = query.toLowerCase();
    const calLeft = Math.max(0, this.userGoals.calorieTarget - totals.calories);
    const pLeft = Math.max(0, this.userGoals.proteinTarget - totals.protein);

    if ((q.includes('post') && q.includes('workout')) || q.includes('exercise')) {
      return `💪 **Post-Workout Recovery Strategy**\nFor maximum muscle recovery within 45 minutes of training:\n- **Protein**: Aim for 30-40g fast-digesting protein (Whey Isolate, Egg Whites, or Grilled Chicken Breast).\n- **Carbs**: Pair with 30-50g complex carbs (Oats, Sweet Potato, or Banana) to refill muscle glycogen.\n\n*Your status*: You still need **${pLeft}g protein** today to hit your goal!`;
    }

    if (q.includes('protein') || q.includes('150g') || q.includes('hit protein')) {
      return `🍗 **High Protein Sources & Ideas**\nTo easily hit your **${this.userGoals.proteinTarget}g protein target**:\n1. **Chicken Breast**: 31g protein per 100g\n2. **Non-Fat Greek Yogurt**: 16-20g protein per cup\n3. **Cottage Cheese (Paneer)**: 21g protein per 150g\n4. **Wild Salmon**: 26g protein per fillet\n5. **Whey Protein Scoop**: 24g protein per scoop\n\n*Tip*: Spread protein across 3-4 meals (35-40g each) for optimal muscle protein synthesis.`;
    }

    if (q.includes('loss') || q.includes('weight') || q.includes('deficit') || q.includes('fat')) {
      return `🔥 **Fat Loss & Calorie Deficit Guide**\n- Maintain a moderate calorie deficit (**300-500 kcal** below maintenance).\n- Keep protein high at **${this.userGoals.proteinTarget}g** to prevent muscle loss.\n- Load up on high-volume fiber foods (broccoli, spinach, chia seeds, berries).\n- Drink 500ml water before meals to increase satiety naturally.`;
    }

    if (q.includes('snack') || q.includes('recipes') || q.includes('meal idea')) {
      return `🥗 **3 Quick Nutrient-Dense Meal Ideas**\n1. **Avocado & Egg Sourdough Toast** — 374 kcal | 16g Protein\n2. **Tandoori Paneer Tikka & Salad** — 410 kcal | 26g Protein\n3. **Greek Yogurt Berry Bowl** — 250 kcal | 22g Protein`;
    }

    if (q.includes('keto') || q.includes('low carb')) {
      return `🥑 **Keto & Low-Carb Nutrition**\nKeep net carbs under 30g daily. Focus on healthy fats (Avocado, EVOO, Almonds, Salmon) and quality proteins. Your fat target is **${this.userGoals.fatTarget}g/day**.`;
    }

    if (q.includes('water') || q.includes('drink') || q.includes('hydrate')) {
      return `💧 **Hydration Target**: You've logged **${totals.water || 0} ml** out of your **${this.userGoals.waterTarget} ml** daily goal. Staying hydrated supports metabolic rate, digestion, and cognitive focus!`;
    }

    return `💡 **NutriVision AI Insight**\nBased on your logged meals today (**${totals.calories} / ${this.userGoals.calorieTarget} kcal**, **${totals.protein}g Protein**):\n- Remaining Budget: **${calLeft} kcal** and **${pLeft}g Protein**.\n- Primary Focus: Ensure balanced whole-food meals with adequate hydration (${totals.water || 0}ml logged).\n\nFeel free to ask me for specific recipes, macro splits, or fitness meal advice!`;
  }

  // Populate Goals Form
  populateGoalsForm() {
    if (!this.goalsForm) return;
    this.goalsForm.querySelector('[name="calorieTarget"]').value = this.userGoals.calorieTarget;
    this.goalsForm.querySelector('[name="proteinTarget"]').value = this.userGoals.proteinTarget;
    this.goalsForm.querySelector('[name="carbsTarget"]').value = this.userGoals.carbsTarget;
    this.goalsForm.querySelector('[name="fatTarget"]').value = this.userGoals.fatTarget;
    this.goalsForm.querySelector('[name="fiberTarget"]').value = this.userGoals.fiberTarget;
    this.goalsForm.querySelector('[name="waterTarget"]').value = this.userGoals.waterTarget;
    this.goalsForm.querySelector('[name="primaryGoal"]').value = this.userGoals.primaryGoal;
    this.goalsForm.querySelector('[name="apiKey"]').value = this.userGoals.apiKey || '';
  }

  // Header Macro Rings & Bars
  renderHeaderProgress() {
    const todayLog = StorageManager.getLogForDate(this.currentDate);
    const totals = (todayLog.meals || []).reduce((acc, m) => ({
      calories: acc.calories + (m.calories || 0),
      protein: acc.protein + (m.protein || 0),
      carbs: acc.carbs + (m.carbs || 0),
      fat: acc.fat + (m.fat || 0),
      fiber: acc.fiber + (m.fiber || 0)
    }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });

    const calPct = Math.min(100, Math.round((totals.calories / this.userGoals.calorieTarget) * 100));
    const proteinPct = Math.min(100, Math.round((totals.protein / this.userGoals.proteinTarget) * 100));
    const carbsPct = Math.min(100, Math.round((totals.carbs / this.userGoals.carbsTarget) * 100));
    const fatPct = Math.min(100, Math.round((totals.fat / this.userGoals.fatTarget) * 100));

    // Update Calorie Display
    const calCurrentEl = document.getElementById('header-cal-current');
    const calTargetEl = document.getElementById('header-cal-target');
    const calBarFill = document.getElementById('header-cal-bar');

    if (calCurrentEl) calCurrentEl.textContent = totals.calories;
    if (calTargetEl) calTargetEl.textContent = `/ ${this.userGoals.calorieTarget} kcal`;
    if (calBarFill) calBarFill.style.width = `${calPct}%`;

    // Update Macros
    const pCurrent = document.getElementById('header-protein-current');
    const cCurrent = document.getElementById('header-carbs-current');
    const fCurrent = document.getElementById('header-fat-current');

    if (pCurrent) pCurrent.textContent = `${totals.protein} / ${this.userGoals.proteinTarget}g`;
    if (cCurrent) cCurrent.textContent = `${totals.carbs} / ${this.userGoals.carbsTarget}g`;
    if (fCurrent) fCurrent.textContent = `${totals.fat} / ${this.userGoals.fatTarget}g`;
  }

  // Theme Management
  initTheme() {
    const theme = StorageManager.getTheme();
    document.documentElement.setAttribute('data-theme', theme);
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    StorageManager.setTheme(next);
    this.showToast(`Switched to ${next} theme`);
  }

  // Toast Notification System
  showToast(message, type = 'info') {
    if (!this.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast-item ${type === 'error' ? 'border-rose-500' : 'border-teal-500'}`;
    toast.innerHTML = `
      <span>${type === 'error' ? '⚠️' : '✨'}</span>
      <span>${message}</span>
    `;
    this.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
}

// Instantiate on DOM Loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new NutriVisionApp();
});
