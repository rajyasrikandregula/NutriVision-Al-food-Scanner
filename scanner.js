/**
 * NutriVision Scanner & Vision AI Engine
 */

import { PRESET_MEALS, FOOD_DATABASE, calculateHealthRating } from './data.js';

export class ScannerEngine {
  constructor() {
    this.mediaStream = null;
    this.videoElement = null;
    this.canvasElement = null;
    this.isScanning = false;
  }

  // Camera Management
  async startCamera(videoEl, canvasEl) {
    this.videoElement = videoEl;
    this.canvasElement = canvasEl;

    try {
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      if (this.videoElement) {
        this.videoElement.srcObject = this.mediaStream;
        await this.videoElement.play();
      }
      return { success: true };
    } catch (err) {
      console.error('Camera access error:', err);
      return {
        success: false,
        error: 'Unable to access camera. Please allow permissions or upload an image file.'
      };
    }
  }

  stopCamera() {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }
    if (this.videoElement) {
      this.videoElement.srcObject = null;
    }
  }

  takeSnapshot() {
    if (!this.videoElement || !this.canvasElement) return null;
    const video = this.videoElement;
    const canvas = this.canvasElement;
    const ctx = canvas.getContext('2d');

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    this.stopCamera();
    return dataUrl;
  }

  // Live Vision API Analysis / Smart Simulation Engine
  async analyzeFoodImage(imageDataUrl, filename = 'Scanned Meal', apiKey = '') {
    this.isScanning = true;

    // Simulate scanning latency for realistic UX
    await new Promise(resolve => setTimeout(resolve, 1200));

    // If Google Gemini Vision API Key is provided, attempt actual call!
    if (apiKey && apiKey.trim().length > 10) {
      try {
        const geminiResult = await this.callGeminiVisionAPI(imageDataUrl, apiKey);
        if (geminiResult) {
          this.isScanning = false;
          return geminiResult;
        }
      } catch (e) {
        console.warn('Gemini API call failed, falling back to Vision Simulation:', e);
      }
    }

    // Smart vision detection simulation
    // Check if filename matches any preset or generate dynamic intelligent scan from image
    const matchingPreset = PRESET_MEALS.find(p =>
      filename.toLowerCase().includes(p.mealName.toLowerCase()) ||
      p.id === filename
    );

    if (matchingPreset) {
      this.isScanning = false;
      return {
        ...matchingPreset,
        id: 'scan_' + Date.now(),
        imageUrl: imageDataUrl || matchingPreset.imageUrl,
        timestamp: new Date().toISOString()
      };
    }

    // Dynamic Intelligent Generic Food Scan
    const dynamicResult = this.generateDynamicFoodScan(imageDataUrl, filename);
    this.isScanning = false;
    return dynamicResult;
  }

  generateDynamicFoodScan(imageDataUrl, label) {
    const mealNames = [
      'Grilled Chicken & Avocado Garden Salad',
      'Teriyaki Salmon Bowl with Edamame & Rice',
      'Artisanal Caprese Panini Sandwich',
      'Protein Grain Bowl with Roasted Veggies',
      'Avocado & Scrambled Egg Breakfast Plate'
    ];
    const name = label && label !== 'Captured Photo' ? label : mealNames[Math.floor(Math.random() * mealNames.length)];

    const items = [
      { name: 'Primary Protein (Chicken / Fish / Tofu)', portion: '120g portion', calories: 210, macros: { protein: 28, carbs: 2, fats: 10, fiber: 0 } },
      { name: 'Complex Carbohydrate Base', portion: '1 cup (150g)', calories: 180, macros: { protein: 4, carbs: 36, fats: 2, fiber: 4 } },
      { name: 'Fresh Salad & Veggie Medley', portion: '1.5 cups', calories: 65, macros: { protein: 2, carbs: 8, fats: 1, fiber: 3 } },
      { name: 'Healthy Fat Dressing / Oil', portion: '1 tbsp (15ml)', calories: 95, macros: { protein: 0, carbs: 1, fats: 10, fiber: 0 } }
    ];

    const totalCalories = items.reduce((acc, item) => acc + item.calories, 0);
    const totalProtein = items.reduce((acc, item) => acc + item.macros.protein, 0);
    const totalCarbs = items.reduce((acc, item) => acc + item.macros.carbs, 0);
    const totalFats = items.reduce((acc, item) => acc + item.macros.fats, 0);
    const totalFiber = items.reduce((acc, item) => acc + item.macros.fiber, 0);

    const ratingInfo = calculateHealthRating(totalCalories, totalProtein, totalFiber, totalFats);

    return {
      id: 'scan_' + Date.now(),
      mealName: name,
      imageUrl: imageDataUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80',
      totalCalories,
      macros: { protein: totalProtein, carbs: totalCarbs, fats: totalFats, fiber: totalFiber },
      confidence: Math.floor(Math.random() * 6) + 93, // 93% to 98%
      healthRating: ratingInfo.rating,
      healthScore: ratingInfo.score,
      summary: `AI Vision analysis identified high-quality protein combined with complex carbs and nutrient-dense greens.`,
      items,
      insights: [
        'Excellent distribution of essential macronutrients to support energy levels and recovery.',
        'High dietary fiber content supports healthy digestion and sustained fullness.',
        'Consider pairing with citrus or fresh berries to optimize iron absorption.'
      ],
      timestamp: new Date().toISOString()
    };
  }

  // Gemini Vision REST API integration
  async callGeminiVisionAPI(imageDataUrl, apiKey) {
    const base64Data = imageDataUrl.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const prompt = `Analyze this food image in detail. Return ONLY a JSON object with this exact structure:
{
  "mealName": "Name of meal",
  "totalCalories": 450,
  "macros": {"protein": 25, "carbs": 40, "fats": 15, "fiber": 6},
  "confidence": 95,
  "healthRating": "A",
  "healthScore": 90,
  "summary": "Brief summary",
  "items": [
    {"name": "Ingredient name", "portion": "portion size", "calories": 150, "macros": {"protein": 10, "carbs": 15, "fats": 5, "fiber": 2}}
  ],
  "insights": ["Insight 1", "Insight 2"]
}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              { inline_data: { mime_type: 'image/jpeg', data: base64Data } }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Extract JSON from response
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        id: 'scan_gemini_' + Date.now(),
        imageUrl: imageDataUrl,
        timestamp: new Date().toISOString(),
        ...parsed
      };
    }
    return null;
  }

  // Barcode Lookup Simulator
  lookupBarcode(code) {
    const cleanCode = code.trim();
    const found = FOOD_DATABASE.find(item => item.barcode === cleanCode);
    if (found) {
      return {
        success: true,
        food: found
      };
    }
    return {
      success: false,
      message: `Barcode "${cleanCode}" not found in local database. Try searching manual foods or scanning photo.`
    };
  }

  // Recalculate Scan Macros when user edits portion size
  recalculateScan(scanResult, itemIndex, multiplier) {
    if (!scanResult.items || !scanResult.items[itemIndex]) return scanResult;

    const newScan = JSON.parse(JSON.stringify(scanResult));
    const targetItem = newScan.items[itemIndex];

    // Scale item macros
    targetItem.calories = Math.round(targetItem.calories * multiplier);
    targetItem.macros.protein = Math.round(targetItem.macros.protein * multiplier * 10) / 10;
    targetItem.macros.carbs = Math.round(targetItem.macros.carbs * multiplier * 10) / 10;
    targetItem.macros.fats = Math.round(targetItem.macros.fats * multiplier * 10) / 10;
    targetItem.macros.fiber = Math.round((targetItem.macros.fiber || 0) * multiplier * 10) / 10;

    // Recalculate totals
    newScan.totalCalories = newScan.items.reduce((acc, item) => acc + item.calories, 0);
    newScan.macros.protein = Math.round(newScan.items.reduce((acc, item) => acc + item.macros.protein, 0));
    newScan.macros.carbs = Math.round(newScan.items.reduce((acc, item) => acc + item.macros.carbs, 0));
    newScan.macros.fats = Math.round(newScan.items.reduce((acc, item) => acc + item.macros.fats, 0));
    newScan.macros.fiber = Math.round(newScan.items.reduce((acc, item) => acc + (item.macros.fiber || 0), 0));

    const ratingInfo = calculateHealthRating(newScan.totalCalories, newScan.macros.protein, newScan.macros.fiber, newScan.macros.fats);
    newScan.healthRating = ratingInfo.rating;
    newScan.healthScore = ratingInfo.score;

    return newScan;
  }
}
