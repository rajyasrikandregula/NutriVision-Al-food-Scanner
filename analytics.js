/**
 * NutriVision Analytics Engine & Data Exporter
 */

export class AnalyticsEngine {
  // Render Calorie Line Chart (Past 7 Days)
  static renderCalorieTrendChart(svgElement, logs, goals) {
    if (!svgElement) return;

    // Generate last 7 days keys
    const dates = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;
      const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
      dates.push({ dateStr, dayLabel });
    }

    // Extract calorie data
    const pointsData = dates.map(item => {
      const log = logs[item.dateStr];
      const calories = log && log.meals ? log.meals.reduce((sum, m) => sum + (m.calories || 0), 0) : 0;
      return { ...item, calories };
    });

    const width = 600;
    const height = 240;
    const padding = { top: 30, right: 30, bottom: 40, left: 50 };

    const maxVal = Math.max(goals.calorieTarget * 1.25, ...pointsData.map(d => d.calories), 1500);

    const getX = (index) => padding.left + (index / (pointsData.length - 1)) * (width - padding.left - padding.right);
    const getY = (val) => height - padding.bottom - (val / maxVal) * (height - padding.top - padding.bottom);

    // Target Line
    const targetY = getY(goals.calorieTarget);

    let pathD = '';
    const dots = [];

    pointsData.forEach((pt, i) => {
      const x = getX(i);
      const y = getY(pt.calories);
      dots.push({ x, y, val: pt.calories, label: pt.dayLabel, dateStr: pt.dateStr });

      if (i === 0) {
        pathD += `M ${x} ${y}`;
      } else {
        const prevX = getX(i - 1);
        const prevY = getY(pointsData[i - 1].calories);
        const cpX1 = prevX + (x - prevX) / 2;
        const cpX2 = prevX + (x - prevX) / 2;
        pathD += ` C ${cpX1} ${prevY}, ${cpX2} ${y}, ${x} ${y}`;
      }
    });

    // Gradient fill path
    const areaD = `${pathD} L ${getX(pointsData.length - 1)} ${height - padding.bottom} L ${getX(0)} ${height - padding.bottom} Z`;

    let html = `
      <defs>
        <linearGradient id="calorieGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.0" />
        </linearGradient>
        <linearGradient id="targetGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.1" />
        </linearGradient>
      </defs>

      <!-- Target Goal Line -->
      <line x1="${padding.left}" y1="${targetY}" x2="${width - padding.right}" y2="${targetY}" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.8" />
      <text x="${width - padding.right - 5}" y="${targetY - 6}" fill="#f59e0b" font-size="11" font-weight="600" text-anchor="end">Target: ${goals.calorieTarget} kcal</text>

      <!-- Grid Horizontal Lines -->
      <line x1="${padding.left}" y1="${getY(0)}" x2="${width - padding.right}" y2="${getY(0)}" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
      <line x1="${padding.left}" y1="${getY(maxVal / 2)}" x2="${width - padding.right}" y2="${getY(maxVal / 2)}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="2,2" />

      <!-- Area Gradient -->
      <path d="${areaD}" fill="url(#calorieGrad)" />

      <!-- Smooth Curve -->
      <path d="${pathD}" fill="none" stroke="#2dd4bf" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Dots & Labels -->
    `;

    dots.forEach(d => {
      html += `
        <circle cx="${d.x}" cy="${d.y}" r="5.5" fill="#0f172a" stroke="#2dd4bf" stroke-width="3" />
        <text x="${d.x}" y="${d.y - 12}" fill="#2dd4bf" font-size="11" font-weight="700" font-family="monospace" text-anchor="middle">${d.val > 0 ? d.val : ''}</text>
        <text x="${d.x}" y="${height - 12}" fill="#94a3b8" font-size="12" font-weight="500" text-anchor="middle">${d.label}</text>
      `;
    });

    svgElement.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svgElement.innerHTML = html;
  }

  // Render Macro Distribution Donut Chart
  static renderMacroDonutChart(svgElement, totals) {
    if (!svgElement) return;

    const protein = totals.protein * 4; // 4 kcal/g
    const carbs = totals.carbs * 4;     // 4 kcal/g
    const fat = totals.fat * 9;         // 9 kcal/g
    const totalMacroKcal = protein + carbs + fat || 1;

    const pPct = (protein / totalMacroKcal) * 100;
    const cPct = (carbs / totalMacroKcal) * 100;
    const fPct = (fat / totalMacroKcal) * 100;

    const size = 200;
    const strokeWidth = 24;
    const center = size / 2;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    const pOffset = 0;
    const pDash = (pPct / 100) * circumference;

    const cOffset = -pDash;
    const cDash = (cPct / 100) * circumference;

    const fOffset = -(pDash + cDash);
    const fDash = (fPct / 100) * circumference;

    const html = `
      <svg viewBox="0 0 ${size} ${size}" class="w-full h-full transform -rotate-90">
        <!-- Background Ring -->
        <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="${strokeWidth}" />

        <!-- Protein (Teal) -->
        <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="#2dd4bf" stroke-width="${strokeWidth}"
          stroke-dasharray="${pDash} ${circumference}" stroke-dashoffset="${pOffset}" stroke-linecap="round" />

        <!-- Carbs (Amber) -->
        <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="#f59e0b" stroke-width="${strokeWidth}"
          stroke-dasharray="${cDash} ${circumference}" stroke-dashoffset="${cOffset}" stroke-linecap="round" />

        <!-- Fat (Rose) -->
        <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="#f43f5e" stroke-width="${strokeWidth}"
          stroke-dasharray="${fDash} ${circumference}" stroke-dashoffset="${fOffset}" stroke-linecap="round" />
      </svg>
    `;

    svgElement.innerHTML = html;
  }

  // Export CSV Data
  static exportCSV(logs) {
    const rows = [
      ['Date', 'Meal Name', 'Category', 'Calories (kcal)', 'Protein (g)', 'Carbs (g)', 'Fat (g)', 'Fiber (g)']
    ];

    Object.keys(logs).sort().forEach(dateStr => {
      const dayLog = logs[dateStr];
      if (dayLog && dayLog.meals) {
        dayLog.meals.forEach(m => {
          rows.push([
            dateStr,
            `"${m.mealName.replace(/"/g, '""')}"`,
            m.category || 'General',
            m.calories || 0,
            m.protein || 0,
            m.carbs || 0,
            m.fat || 0,
            m.fiber || 0
          ]);
        });
      }
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `nutrivision_logs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Export JSON Backup
  static exportJSON(logs, goals) {
    const data = {
      exportDate: new Date().toISOString(),
      app: 'NutriVision AI Food Scanner & Nutrition Tracker',
      goals,
      logs
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutrivision_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
