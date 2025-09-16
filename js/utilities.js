// Utilities for Color Palette Generator

const ColorUtils = {
  // Convert color to different formats
  colorToFormats: (hex) => {
    return {
      hex: hex.toUpperCase(),
      rgb: ColorUtils.hexToRgb(hex),
      hsl: ColorUtils.hexToHslString(hex),
      hsv: ColorUtils.hexToHsv(hex),
    };
  },

  // Get color name approximation
  getColorName: (hex) => {
    const colors = {
      "#FF0000": "Red",
      "#00FF00": "Green",
      "#0000FF": "Blue",
      "#FFFF00": "Yellow",
      "#FF00FF": "Magenta",
      "#00FFFF": "Cyan",
      "#000000": "Black",
      "#FFFFFF": "White",
      "#808080": "Gray",
      "#FFA500": "Orange",
      "#800080": "Purple",
      "#FFC0CB": "Pink",
      "#A52A2A": "Brown",
      "#008000": "Dark Green",
      "#000080": "Navy",
    };

    // Find closest color (simplified)
    let closestColor = "#000000";
    let minDistance = Infinity;

    Object.keys(colors).forEach((colorHex) => {
      const distance = ColorUtils.colorDistance(hex, colorHex);
      if (distance < minDistance) {
        minDistance = distance;
        closestColor = colorHex;
      }
    });

    return colors[closestColor] || "Unknown";
  },

  // Calculate color distance
  colorDistance: (hex1, hex2) => {
    const rgb1 = ColorUtils.hexToRgbValues(hex1);
    const rgb2 = ColorUtils.hexToRgbValues(hex2);

    return Math.sqrt(
      Math.pow(rgb1.r - rgb2.r, 2) +
        Math.pow(rgb1.g - rgb2.g, 2) +
        Math.pow(rgb1.b - rgb2.b, 2)
    );
  },

  // Convert hex to RGB values
  hexToRgbValues: (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  },

  // Convert hex to RGB string
  hexToRgb: (hex) => {
    const { r, g, b } = ColorUtils.hexToRgbValues(hex);
    return `rgb(${r}, ${g}, ${b})`;
  },

  // Convert hex to HSL string
  hexToHslString: (hex) => {
    const { r, g, b } = ColorUtils.hexToRgbValues(hex);
    const rNorm = r / 255;
    const gNorm = g / 255;
    const bNorm = b / 255;

    const max = Math.max(rNorm, gNorm, bNorm);
    const min = Math.min(rNorm, gNorm, bNorm);
    let h,
      s,
      l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rNorm:
          h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0);
          break;
        case gNorm:
          h = (bNorm - rNorm) / d + 2;
          break;
        case bNorm:
          h = (rNorm - gNorm) / d + 4;
          break;
      }
      h /= 6;
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(
      l * 100
    )}%)`;
  },

  // Convert hex to HSV
  hexToHsv: (hex) => {
    const { r, g, b } = ColorUtils.hexToRgbValues(hex);
    const rNorm = r / 255;
    const gNorm = g / 255;
    const bNorm = b / 255;

    const max = Math.max(rNorm, gNorm, bNorm);
    const min = Math.min(rNorm, gNorm, bNorm);
    const diff = max - min;

    let h = 0;
    if (diff !== 0) {
      switch (max) {
        case rNorm:
          h = ((gNorm - bNorm) / diff) % 6;
          break;
        case gNorm:
          h = (bNorm - rNorm) / diff + 2;
          break;
        case bNorm:
          h = (rNorm - gNorm) / diff + 4;
          break;
      }
      h *= 60;
      if (h < 0) h += 360;
    }

    const s = max === 0 ? 0 : diff / max;
    const v = max;

    return `hsv(${Math.round(h)}, ${Math.round(s * 100)}%, ${Math.round(
      v * 100
    )}%)`;
  },

  // Check if color is light or dark
  isLightColor: (hex) => {
    const { r, g, b } = ColorUtils.hexToRgbValues(hex);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128;
  },

  // Get contrasting text color
  getContrastColor: (hex) => {
    return ColorUtils.isLightColor(hex) ? "#000000" : "#FFFFFF";
  },

  // Generate random color with constraints
  generateRandomColorWithConstraints: (options = {}) => {
    const {
      minSaturation = 0,
      maxSaturation = 100,
      minLightness = 0,
      maxLightness = 100,
      hueRange = null, // [min, max] or null for any hue
    } = options;

    let h = hueRange
      ? Math.random() * (hueRange[1] - hueRange[0]) + hueRange[0]
      : Math.random() * 360;

    const s = Math.random() * (maxSaturation - minSaturation) + minSaturation;
    const l = Math.random() * (maxLightness - minLightness) + minLightness;

    return ColorUtils.hslToHex(h, s, l);
  },

  // Convert HSL to Hex
  hslToHex: (h, s, l) => {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0,
      g = 0,
      b = 0;

    if (0 <= h && h < 60) {
      r = c;
      g = x;
      b = 0;
    } else if (60 <= h && h < 120) {
      r = x;
      g = c;
      b = 0;
    } else if (120 <= h && h < 180) {
      r = 0;
      g = c;
      b = x;
    } else if (180 <= h && h < 240) {
      r = 0;
      g = x;
      b = c;
    } else if (240 <= h && h < 300) {
      r = x;
      g = 0;
      b = c;
    } else if (300 <= h && h < 360) {
      r = c;
      g = 0;
      b = x;
    }

    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);

    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  },
};

// DOM utilities
const DOMUtils = {
  // Create element with properties
  createElement: (tag, props = {}, children = []) => {
    const element = document.createElement(tag);

    Object.keys(props).forEach((key) => {
      if (key === "className") {
        element.className = props[key];
      } else if (key === "style" && typeof props[key] === "object") {
        Object.assign(element.style, props[key]);
      } else if (key.startsWith("data-")) {
        element.setAttribute(key, props[key]);
      } else {
        element[key] = props[key];
      }
    });

    children.forEach((child) => {
      if (typeof child === "string") {
        element.appendChild(document.createTextNode(child));
      } else {
        element.appendChild(child);
      }
    });

    return element;
  },

  // Debounce function
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function
  throttle: (func, limit) => {
    let inThrottle;
    return function () {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },
};

// Storage utilities
const StorageUtils = {
  // Save data with expiration
  setWithExpiry: (key, value, ttl) => {
    const now = new Date();
    const item = {
      value: value,
      expiry: now.getTime() + ttl,
    };
    localStorage.setItem(key, JSON.stringify(item));
  },

  // Get data with expiration check
  getWithExpiry: (key) => {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) {
      return null;
    }
    const item = JSON.parse(itemStr);
    const now = new Date();
    if (now.getTime() > item.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return item.value;
  },

  // Get storage size
  getStorageSize: () => {
    let total = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length + key.length;
      }
    }
    return total;
  },
};
