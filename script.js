// ==========================================================================
// Color Palette Generator JavaScript
// ==========================================================================

class ColorPaletteGenerator {
  constructor() {
    this.currentPalette = [];
    this.savedPalettes =
      JSON.parse(localStorage.getItem("saved-palettes")) || [];

    this.init();
  }

  init() {
    this.bindEvents();
    this.generateRandomPalette();
    this.renderSavedPalettes();
    this.updateUI();
    this.addVisualEnhancements();
    this.initializeDynamicTheming();
  }

  initializeDynamicTheming() {
    // Set up dynamic theming system
    this.updateThemeColors(this.currentPalette);

    // Add theme transition animations
    document.documentElement.style.setProperty(
      "--theme-transition",
      "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)"
    );
  }

  updateThemeColors(palette) {
    if (!palette || palette.length === 0) return;

    const root = document.documentElement;

    // Update CSS custom properties with new palette colors
    palette.forEach((color, index) => {
      root.style.setProperty(`--palette-color-${index + 1}`, color);
    });

    // Create dynamic gradients based on the palette
    const gradientPrimary = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
    const gradientSecondary = `linear-gradient(135deg, ${palette[3]} 0%, ${palette[4]} 100%)`;

    root.style.setProperty("--gradient-dynamic-primary", gradientPrimary);
    root.style.setProperty("--gradient-dynamic-secondary", gradientSecondary);

    // Update shadow colors
    const rgb1 = this.hexToRgb(palette[0]);
    const rgb2 = this.hexToRgb(palette[1]);

    if (rgb1) {
      root.style.setProperty(
        "--shadow-colored",
        `0 8px 32px rgba(${rgb1.r}, ${rgb1.g}, ${rgb1.b}, 0.3)`
      );
      root.style.setProperty(
        "--shadow-glow",
        `0 0 32px rgba(${rgb1.r}, ${rgb1.g}, ${rgb1.b}, 0.5)`
      );
    }

    // Update border accent color
    if (rgb1) {
      root.style.setProperty(
        "--border-accent",
        `rgba(${rgb1.r}, ${rgb1.g}, ${rgb1.b}, 0.3)`
      );
    }
  }

  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  }

  addVisualEnhancements() {
    // Add smooth scroll animations
    this.addScrollAnimations();

    // Add interactive cursor effects
    this.addCursorEffects();

    // Add dynamic background morphing
    this.addBackgroundMorphing();

    // Add floating geometric shapes
    this.addFloatingShapes();
  }

  addScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animation = "fadeInUp 0.6s ease-out forwards";
        }
      });
    }, observerOptions);

    document
      .querySelectorAll(".controls, .current-palette, .saved-palettes")
      .forEach((el) => {
        observer.observe(el);
      });
  }

  addCursorEffects() {
    // Add glowing cursor effect for interactive elements
    const interactiveElements = document.querySelectorAll(
      ".btn, .color-card, .copy-btn, .action-btn"
    );

    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", (e) => {
        e.target.style.filter = "brightness(1.1) saturate(1.2)";
      });

      element.addEventListener("mouseleave", (e) => {
        e.target.style.filter = "";
      });
    });
  }

  bindEvents() {
    // Generation controls
    document
      .getElementById("generate-btn")
      .addEventListener("click", () => this.handleGenerate());
    document
      .getElementById("palette-type")
      .addEventListener("change", () => this.handleGenerate());
    document
      .getElementById("base-color")
      .addEventListener("change", () => this.handleGenerate());

    // Save/Export/Import
    document
      .getElementById("save-palette-btn")
      .addEventListener("click", () => this.openSaveModal());
    document
      .getElementById("export-btn")
      .addEventListener("click", () => this.exportPalettes());
    document
      .getElementById("import-file")
      .addEventListener("change", (e) => this.importPalettes(e));
    document
      .getElementById("clear-all-btn")
      .addEventListener("click", () => this.clearAllPalettes());

    // Copy format buttons
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", (e) =>
        this.copyPaletteFormat(e.target.dataset.format)
      );
    });

    // Preview button
    document
      .getElementById("preview-btn")
      .addEventListener("click", () => this.openPreviewModal());

    // Modal events
    document
      .getElementById("close-modal")
      .addEventListener("click", () => this.closeSaveModal());
    document
      .getElementById("cancel-save")
      .addEventListener("click", () => this.closeSaveModal());
    document
      .getElementById("confirm-save")
      .addEventListener("click", () => this.savePalette());

    // Preview modal events
    document
      .getElementById("close-preview")
      .addEventListener("click", () => this.closePreviewModal());
    document
      .getElementById("close-preview-btn")
      .addEventListener("click", () => this.closePreviewModal());

    // Close modal on outside click
    document.getElementById("name-modal").addEventListener("click", (e) => {
      if (e.target.id === "name-modal") this.closeSaveModal();
    });

    document.getElementById("preview-modal").addEventListener("click", (e) => {
      if (e.target.id === "preview-modal") this.closePreviewModal();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.code === "Space" && !e.target.matches("input, textarea")) {
        e.preventDefault();
        this.handleGenerate();
      }
      if (e.key === "Escape") {
        this.closeSaveModal();
        this.closePreviewModal();
      }
    });
  }

  handleGenerate() {
    const paletteType = document.getElementById("palette-type").value;
    const baseColor = document.getElementById("base-color").value;

    switch (paletteType) {
      case "random":
        this.generateRandomPalette();
        break;
      case "monochromatic":
        this.generateMonochromaticPalette(baseColor);
        break;
      case "analogous":
        this.generateAnalogousPalette(baseColor);
        break;
      case "complementary":
        this.generateComplementaryPalette(baseColor);
        break;
      case "triadic":
        this.generateTriadicPalette(baseColor);
        break;
    }

    this.renderCurrentPalette();
    this.updateUI();
  }

  // Color Generation Methods
  generateRandomPalette() {
    this.currentPalette = [];
    for (let i = 0; i < 5; i++) {
      this.currentPalette.push(this.generateRandomColor());
    }
  }

  generateMonochromaticPalette(baseColor) {
    const hsl = this.hexToHsl(baseColor);
    this.currentPalette = [];

    for (let i = 0; i < 5; i++) {
      const lightness = Math.max(10, Math.min(90, 20 + i * 15));
      this.currentPalette.push(this.hslToHex(hsl.h, hsl.s, lightness));
    }
  }

  generateAnalogousPalette(baseColor) {
    const hsl = this.hexToHsl(baseColor);
    this.currentPalette = [];

    for (let i = 0; i < 5; i++) {
      const hue = (hsl.h + i * 30 - 60) % 360;
      const saturation = Math.max(
        30,
        Math.min(90, hsl.s + (Math.random() - 0.5) * 20)
      );
      const lightness = Math.max(
        20,
        Math.min(80, hsl.l + (Math.random() - 0.5) * 30)
      );
      this.currentPalette.push(this.hslToHex(hue, saturation, lightness));
    }
  }

  generateComplementaryPalette(baseColor) {
    const hsl = this.hexToHsl(baseColor);
    this.currentPalette = [];

    // Base color
    this.currentPalette.push(baseColor);

    // Complementary color
    const compHue = (hsl.h + 180) % 360;
    this.currentPalette.push(this.hslToHex(compHue, hsl.s, hsl.l));

    // Variations
    for (let i = 0; i < 3; i++) {
      const hue = i % 2 === 0 ? hsl.h : compHue;
      const saturation = Math.max(
        30,
        Math.min(90, hsl.s + (Math.random() - 0.5) * 40)
      );
      const lightness = Math.max(20, Math.min(80, 30 + i * 20));
      this.currentPalette.push(this.hslToHex(hue, saturation, lightness));
    }
  }

  generateTriadicPalette(baseColor) {
    const hsl = this.hexToHsl(baseColor);
    this.currentPalette = [];

    for (let i = 0; i < 5; i++) {
      const hue = (hsl.h + i * 120) % 360;
      const saturation = Math.max(
        40,
        Math.min(90, hsl.s + (Math.random() - 0.5) * 30)
      );
      const lightness = Math.max(
        25,
        Math.min(75, hsl.l + (Math.random() - 0.5) * 30)
      );
      this.currentPalette.push(this.hslToHex(hue, saturation, lightness));
    }
  }

  generateRandomColor() {
    return (
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")
    );
  }

  // Color Conversion Utilities
  hexToHsl(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h,
      s,
      l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }

    return { h: h * 360, s: s * 100, l: l * 100 };
  }

  hslToHex(h, s, l) {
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
  }

  hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  }

  hexToHslString(hex) {
    const hsl = this.hexToHsl(hex);
    return `hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(
      hsl.l
    )}%)`;
  }

  // UI Rendering Methods
  renderCurrentPalette() {
    const paletteDisplay = document.getElementById("palette-display");
    paletteDisplay.innerHTML = "";

    this.currentPalette.forEach((color, index) => {
      const colorCard = document.createElement("div");
      colorCard.className = "color-card";
      colorCard.style.backgroundColor = color;
      colorCard.style.animationDelay = `${index * 0.1}s`;
      colorCard.addEventListener("click", () =>
        this.copyColorToClipboard(color)
      );

      const colorInfo = document.createElement("div");
      colorInfo.className = "color-info";
      colorInfo.innerHTML = `
        <div style="font-weight: 600; margin-bottom: 4px;">${color.toUpperCase()}</div>
        <div style="font-size: 0.8em; opacity: 0.9;">${this.getColorName(
          color
        )}</div>
      `;

      colorCard.appendChild(colorInfo);
      paletteDisplay.appendChild(colorCard);
    });

    // Update the dynamic theme with the new palette
    this.updateThemeColors(this.currentPalette);
  }

  getColorName(hex) {
    // Convert hex to RGB for color analysis
    const rgb = this.hexToRgbValues(hex);
    const { r, g, b } = rgb;

    // Convert RGB to HSL for better color classification
    const hsl = this.hexToHsl(hex);
    const { h, s, l } = hsl;

    // Check for grayscale colors first (very low saturation)
    if (s < 8) {
      if (l < 3) return "Void Black";
      if (l < 6) return "Obsidian";
      if (l < 10) return "Jet Black";
      if (l < 14) return "Charcoal";
      if (l < 18) return "Graphite";
      if (l < 22) return "Anthracite";
      if (l < 26) return "Dark Slate";
      if (l < 30) return "Storm Gray";
      if (l < 34) return "Pewter";
      if (l < 38) return "Steel Gray";
      if (l < 42) return "Battleship";
      if (l < 46) return "Granite";
      if (l < 50) return "Dove Gray";
      if (l < 54) return "Silver Gray";
      if (l < 58) return "Ash Gray";
      if (l < 62) return "Light Slate";
      if (l < 66) return "Pearl Gray";
      if (l < 70) return "Platinum";
      if (l < 74) return "Silver";
      if (l < 78) return "Light Silver";
      if (l < 82) return "Moonstone";
      if (l < 86) return "Misty Gray";
      if (l < 90) return "Fog";
      if (l < 94) return "Ghost White";
      if (l < 97) return "Snow White";
      return "Pure White";
    }

    // Function to get base color family name based on hue (FIXED RANGES)
    const getColorFamily = (hue) => {
      // Normalize hue to 0-360 range
      const normalizedHue = ((hue % 360) + 360) % 360;

      // Proper color wheel mapping
      if (normalizedHue >= 0 && normalizedHue < 15) return "red";
      if (normalizedHue >= 15 && normalizedHue < 45) return "orange";
      if (normalizedHue >= 45 && normalizedHue < 75) return "yellow";
      if (normalizedHue >= 75 && normalizedHue < 105) return "lime";
      if (normalizedHue >= 105 && normalizedHue < 135) return "green";
      if (normalizedHue >= 135 && normalizedHue < 165) return "teal";
      if (normalizedHue >= 165 && normalizedHue < 195) return "cyan";
      if (normalizedHue >= 195 && normalizedHue < 225) return "blue";
      if (normalizedHue >= 225 && normalizedHue < 255) return "indigo";
      if (normalizedHue >= 255 && normalizedHue < 285) return "purple";
      if (normalizedHue >= 285 && normalizedHue < 315) return "magenta";
      if (normalizedHue >= 315 && normalizedHue < 345) return "pink";
      if (normalizedHue >= 345 && normalizedHue < 360) return "red";
      return "red"; // fallback
    };

    const colorFamily = getColorFamily(h);

    // Very light colors (pastels) - 85%+ lightness
    if (l > 85) {
      if (s > 60) {
        switch (colorFamily) {
          case "red":
            return "Strawberry Cream";
          case "orange":
            return "Papaya Sunset";
          case "yellow":
            return "Buttercup Dream";
          case "lime":
            return "Honeydew Whisper";
          case "green":
            return "Jade Mist";
          case "teal":
            return "Seafoam Kiss";
          case "cyan":
            return "Arctic Breeze";
          case "blue":
            return "Celestial Blue";
          case "indigo":
            return "Moonbeam";
          case "purple":
            return "Amethyst Haze";
          case "magenta":
            return "Rose Garden";
          case "pink":
            return "Flamingo Feather";
          default:
            return "Pearl Blush";
        }
      } else if (s > 30) {
        switch (colorFamily) {
          case "red":
            return "Cherry Blossom";
          case "orange":
            return "Apricot Cream";
          case "yellow":
            return "Banana Silk";
          case "lime":
            return "Spring Meadow";
          case "green":
            return "Mint Julep";
          case "teal":
            return "Ocean Foam";
          case "cyan":
            return "Glacier Blue";
          case "blue":
            return "Powder Sky";
          case "indigo":
            return "Twilight Mist";
          case "purple":
            return "Lilac Dreams";
          case "magenta":
            return "Fairy Tale";
          case "pink":
            return "Rose Petal";
          default:
            return "Swan Feather";
        }
      } else {
        return "Ivory Silk";
      }
    }

    // Very dark colors (deep shades) - under 15% lightness
    if (l < 15) {
      if (s > 70) {
        switch (colorFamily) {
          case "red":
            return "Crimson Shadow";
          case "orange":
            return "Molten Copper";
          case "yellow":
            return "Ancient Gold";
          case "lime":
            return "Forest Depths";
          case "green":
            return "Emerald Night";
          case "teal":
            return "Abyssal Teal";
          case "cyan":
            return "Deep Ocean";
          case "blue":
            return "Midnight Storm";
          case "indigo":
            return "Royal Indigo";
          case "purple":
            return "Wizard Purple";
          case "magenta":
            return "Dark Orchid";
          case "pink":
            return "Burgundy Wine";
          default:
            return "Vampire Red";
        }
      } else if (s > 40) {
        switch (colorFamily) {
          case "red":
            return "Dark Mahogany";
          case "orange":
            return "Rustic Brown";
          case "yellow":
            return "Olive Drab";
          case "lime":
            return "Military Green";
          case "green":
            return "Pine Forest";
          case "teal":
            return "Deep Lagoon";
          case "cyan":
            return "Naval Blue";
          case "blue":
            return "Admiral Navy";
          case "indigo":
            return "Starless Night";
          case "purple":
            return "Gothic Purple";
          case "magenta":
            return "Mystic Plum";
          case "pink":
            return "Dark Rose";
          default:
            return "Shadowy Red";
        }
      } else {
        return "Charcoal Void";
      }
    }

    // Dark colors (15-30% lightness)
    if (l >= 15 && l < 30) {
      if (s > 70) {
        switch (colorFamily) {
          case "red":
            return "Cardinal Fire";
          case "orange":
            return "Autumn Spice";
          case "yellow":
            return "Golden Honey";
          case "lime":
            return "Jungle Vine";
          case "green":
            return "Evergreen Pine";
          case "teal":
            return "Deep Lagoon";
          case "cyan":
            return "Storm Steel";
          case "blue":
            return "Ocean Depth";
          case "indigo":
            return "Midnight Sapphire";
          case "purple":
            return "Royal Amethyst";
          case "magenta":
            return "Velvet Violet";
          case "pink":
            return "Rose Thorns";
          default:
            return "Dark Crimson";
        }
      } else if (s > 40) {
        switch (colorFamily) {
          case "red":
            return "Antique Copper";
          case "orange":
            return "Clay Pottery";
          case "yellow":
            return "Ancient Bronze";
          case "lime":
            return "Herb Garden";
          case "green":
            return "Moss Stone";
          case "teal":
            return "Pine Needle";
          case "cyan":
            return "Slate Storm";
          case "blue":
            return "Denim Wash";
          case "indigo":
            return "Steel Blue";
          case "purple":
            return "Twilight Mauve";
          case "magenta":
            return "Heather Lilac";
          case "pink":
            return "Dusty Rose";
          default:
            return "Earth Clay";
        }
      } else {
        return "Shadow Charcoal";
      }
    }

    // Medium colors (30-50% lightness)
    if (l >= 30 && l < 50) {
      if (s > 80) {
        switch (colorFamily) {
          case "red":
            return "Ruby Fire";
          case "orange":
            return "Mandarin Burst";
          case "yellow":
            return "Sunflower Gold";
          case "lime":
            return "Electric Lime";
          case "green":
            return "Emerald Flash";
          case "teal":
            return "Tropical Turquoise";
          case "cyan":
            return "Neon Cyan";
          case "blue":
            return "Electric Blue";
          case "indigo":
            return "Cosmic Violet";
          case "purple":
            return "Mystic Purple";
          case "magenta":
            return "Neon Magenta";
          case "pink":
            return "Hot Flamingo";
          default:
            return "Vivid Crimson";
        }
      } else if (s > 50) {
        switch (colorFamily) {
          case "red":
            return "Coral Sunset";
          case "orange":
            return "Papaya Orange";
          case "yellow":
            return "Honey Gold";
          case "lime":
            return "Spring Green";
          case "green":
            return "Jade Stone";
          case "teal":
            return "Sea Glass";
          case "cyan":
            return "Aqua Dream";
          case "blue":
            return "Ocean Blue";
          case "indigo":
            return "Periwinkle";
          case "purple":
            return "Iris Purple";
          case "magenta":
            return "Berry Fuchsia";
          case "pink":
            return "Rose Coral";
          default:
            return "Warm Coral";
        }
      } else {
        switch (colorFamily) {
          case "red":
            return "Dusty Coral";
          case "orange":
            return "Terracotta";
          case "yellow":
            return "Desert Sand";
          case "lime":
            return "Sage Brush";
          case "green":
            return "Eucalyptus";
          case "teal":
            return "Sea Mist";
          case "cyan":
            return "Misty Teal";
          case "blue":
            return "Cloudy Blue";
          case "indigo":
            return "Storm Cloud";
          case "purple":
            return "Lavender Mist";
          case "magenta":
            return "Dusty Mauve";
          case "pink":
            return "Vintage Rose";
          default:
            return "Sandy Beige";
        }
      }
    }

    // Medium-bright colors (50-70% lightness)
    if (l >= 50 && l < 70) {
      if (s > 70) {
        switch (colorFamily) {
          case "red":
            return "Watermelon Red";
          case "orange":
            return "Sunset Orange";
          case "yellow":
            return "Canary Yellow";
          case "lime":
            return "Lime Zest";
          case "green":
            return "Garden Green";
          case "teal":
            return "Tropical Teal";
          case "cyan":
            return "Bright Cyan";
          case "blue":
            return "Sky Blue";
          case "indigo":
            return "Cornflower";
          case "purple":
            return "Violet Bloom";
          case "magenta":
            return "Bright Magenta";
          case "pink":
            return "Bubblegum Pink";
          default:
            return "Bright Red";
        }
      } else if (s > 40) {
        switch (colorFamily) {
          case "red":
            return "Salmon Pink";
          case "orange":
            return "Peach Bellini";
          case "yellow":
            return "Buttercup";
          case "lime":
            return "Citrus Green";
          case "green":
            return "Sage Green";
          case "teal":
            return "Aqua Marine";
          case "cyan":
            return "Robin Blue";
          case "blue":
            return "Powder Blue";
          case "indigo":
            return "Iris Blue";
          case "purple":
            return "Wisteria";
          case "magenta":
            return "Mauve Pink";
          case "pink":
            return "Ballet Pink";
          default:
            return "Soft Coral";
        }
      } else {
        switch (colorFamily) {
          case "red":
            return "Rose Mist";
          case "orange":
            return "Champagne";
          case "yellow":
            return "Cream Silk";
          case "lime":
            return "Spring Mint";
          case "green":
            return "Mint Leaf";
          case "teal":
            return "Sea Breeze";
          case "cyan":
            return "Morning Sky";
          case "blue":
            return "Cloud Blue";
          case "indigo":
            return "Lavender Sky";
          case "purple":
            return "Soft Lavender";
          case "magenta":
            return "Rose Quartz";
          case "pink":
            return "Blush Rose";
          default:
            return "Vanilla Cream";
        }
      }
    }

    // Bright colors (70-85% lightness)
    if (l >= 70 && l < 85) {
      if (s > 50) {
        switch (colorFamily) {
          case "red":
            return "Strawberry Fizz";
          case "orange":
            return "Tangerine Dream";
          case "yellow":
            return "Lemon Drop";
          case "lime":
            return "Lime Sherbet";
          case "green":
            return "Mint Candy";
          case "teal":
            return "Aqua Splash";
          case "cyan":
            return "Crystal Blue";
          case "blue":
            return "Cotton Blue";
          case "indigo":
            return "Fairy Blue";
          case "purple":
            return "Lavender Ice";
          case "magenta":
            return "Candy Pink";
          case "pink":
            return "Pink Lemonade";
          default:
            return "Sweet Pink";
        }
      } else {
        switch (colorFamily) {
          case "red":
            return "Pink Champagne";
          case "orange":
            return "Peach Silk";
          case "yellow":
            return "Butter Cream";
          case "lime":
            return "Lime Frost";
          case "green":
            return "Mint Frost";
          case "teal":
            return "Ocean Mist";
          case "cyan":
            return "Pale Aqua";
          case "blue":
            return "Angel Blue";
          case "indigo":
            return "Moonlight Blue";
          case "purple":
            return "Soft Lavender";
          case "magenta":
            return "Rose Silk";
          case "pink":
            return "Ballerina Pink";
          default:
            return "Pearl Cream";
        }
      }
    }

    // Fallback for any remaining colors with more creative naming
    const saturationName =
      s > 80 ? "Electric" : s > 60 ? "Vibrant" : s > 40 ? "Soft" : "Whisper";
    const lightnessName =
      l > 75 ? "Bright" : l > 50 ? "Rich" : l > 25 ? "Deep" : "Shadow";

    const creativeColorNames = {
      red: ["Crimson", "Ruby", "Cherry", "Cardinal", "Scarlet", "Rose"],
      orange: ["Amber", "Copper", "Papaya", "Tangerine", "Sunset", "Flame"],
      yellow: ["Gold", "Honey", "Lemon", "Canary", "Butter", "Sunshine"],
      lime: ["Chartreuse", "Spring", "Citrus", "Neon", "Electric", "Zest"],
      green: ["Emerald", "Jade", "Forest", "Sage", "Mint", "Olive"],
      teal: ["Turquoise", "Aqua", "Ocean", "Lagoon", "Seafoam", "Mermaid"],
      cyan: ["Azure", "Sky", "Crystal", "Ice", "Frost", "Arctic"],
      blue: ["Sapphire", "Navy", "Cobalt", "Royal", "Denim", "Ocean"],
      indigo: ["Midnight", "Storm", "Steel", "Twilight", "Galaxy", "Cosmic"],
      purple: ["Amethyst", "Violet", "Plum", "Orchid", "Lavender", "Mystic"],
      magenta: ["Fuchsia", "Berry", "Wine", "Rose", "Bloom", "Passion"],
      pink: ["Blush", "Coral", "Peach", "Flamingo", "Ballet", "Cotton"],
    };

    const nameArray = creativeColorNames[colorFamily] || creativeColorNames.red;
    const baseName = nameArray[Math.floor(Math.random() * nameArray.length)];

    return `${saturationName} ${lightnessName} ${baseName}`;
  }

  addBackgroundMorphing() {
    // Create dynamic background that morphs based on the current palette
    const canvas = document.createElement("canvas");
    canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -2;
      pointer-events: none;
      opacity: 0.1;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const drawMorphingBackground = () => {
      if (!this.currentPalette.length) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const time = Date.now() * 0.001;

      this.currentPalette.forEach((color, index) => {
        const angle = (time + index * 2) * 0.5;
        const x = canvas.width / 2 + Math.cos(angle) * 200;
        const y = canvas.height / 2 + Math.sin(angle) * 200;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 300);
        gradient.addColorStop(0, color + "40");
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });

      animationId = requestAnimationFrame(drawMorphingBackground);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    drawMorphingBackground();
  }

  addFloatingShapes() {
    // Add floating geometric shapes that use palette colors
    const shapesContainer = document.createElement("div");
    shapesContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: -1;
      overflow: hidden;
    `;
    document.body.appendChild(shapesContainer);

    for (let i = 0; i < 8; i++) {
      const shape = document.createElement("div");
      const size = Math.random() * 100 + 50;
      const shapeType = Math.random() > 0.5 ? "circle" : "square";

      shape.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: var(--palette-color-${(i % 5) + 1});
        opacity: 0.1;
        border-radius: ${shapeType === "circle" ? "50%" : "20%"};
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: floatShape ${15 + Math.random() * 20}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
        filter: blur(1px);
      `;

      shapesContainer.appendChild(shape);
    }

    // Add CSS for floating shapes
    if (!document.querySelector("#floating-shapes-styles")) {
      const style = document.createElement("style");
      style.id = "floating-shapes-styles";
      style.textContent = `
        @keyframes floatShape {
          0%, 100% {
            transform: translateY(0px) rotate(0deg) scale(1);
          }
          25% {
            transform: translateY(-50px) rotate(90deg) scale(1.1);
          }
          50% {
            transform: translateY(-20px) rotate(180deg) scale(0.9);
          }
          75% {
            transform: translateY(-80px) rotate(270deg) scale(1.05);
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  colorDistance(hex1, hex2) {
    const rgb1 = this.hexToRgbValues(hex1);
    const rgb2 = this.hexToRgbValues(hex2);

    return Math.sqrt(
      Math.pow(rgb1.r - rgb2.r, 2) +
        Math.pow(rgb1.g - rgb2.g, 2) +
        Math.pow(rgb1.b - rgb2.b, 2)
    );
  }

  hexToRgbValues(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  }

  renderSavedPalettes() {
    const savedPalettesGrid = document.getElementById("saved-palettes-grid");
    const emptyState = document.getElementById("empty-state");

    savedPalettesGrid.innerHTML = "";

    if (this.savedPalettes.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    this.savedPalettes.forEach((palette, index) => {
      const paletteCard = this.createSavedPaletteCard(palette, index);
      savedPalettesGrid.appendChild(paletteCard);
    });
  }

  createSavedPaletteCard(palette, index) {
    const card = document.createElement("div");
    card.className = "saved-palette-card";

    card.innerHTML = `
      <div class="saved-palette-header">
        <div>
          <div class="saved-palette-name">${this.escapeHtml(palette.name)}</div>
          <div class="saved-palette-date">${new Date(
            palette.createdAt
          ).toLocaleDateString()}</div>
        </div>
        <div class="saved-palette-actions">
          <button class="action-btn" onclick="colorGenerator.loadPalette(${index})" title="Load Palette">
            📥
          </button>
          <button class="action-btn" onclick="colorGenerator.deletePalette(${index})" title="Delete Palette">
            🗑️
          </button>
        </div>
      </div>
      <div class="saved-palette-colors">
        ${palette.colors
          .map(
            (color) => `
          <div class="saved-color" 
               style="background-color: ${color}" 
               onclick="colorGenerator.copyColorToClipboard('${color}')"
               title="${color}">
          </div>
        `
          )
          .join("")}
      </div>
    `;

    return card;
  }

  // Palette Management
  openSaveModal() {
    document.getElementById("name-modal").classList.remove("hidden");
    document.getElementById("modal-palette-name").focus();
  }

  closeSaveModal() {
    document.getElementById("name-modal").classList.add("hidden");
    document.getElementById("modal-palette-name").value = "";
  }

  savePalette() {
    const name = document.getElementById("modal-palette-name").value.trim();

    if (!name) {
      alert("Please enter a name for the palette");
      return;
    }

    const palette = {
      id: Date.now().toString(),
      name: name,
      colors: [...this.currentPalette],
      createdAt: new Date().toISOString(),
    };

    this.savedPalettes.unshift(palette);
    this.saveToLocalStorage();
    this.renderSavedPalettes();
    this.closeSaveModal();
    this.showNotification("Palette saved successfully!");
  }

  // Preview Modal Methods
  openPreviewModal() {
    if (this.currentPalette.length === 0) {
      this.showNotification("Please generate a palette first!");
      return;
    }

    const paletteType = document.getElementById("palette-type").value;
    this.renderPreview(paletteType);
    document.getElementById("preview-modal").classList.remove("hidden");
  }

  closePreviewModal() {
    document.getElementById("preview-modal").classList.add("hidden");
  }

  renderPreview(paletteType) {
    const previewContent = document.getElementById("preview-content");
    const previewTitle = document.getElementById("preview-title");

    // Debug: Check if palette exists and has colors
    if (!this.currentPalette || this.currentPalette.length === 0) {
      previewContent.innerHTML = `
        <div style="padding: 2rem; text-align: center; color: red;">
          <h3>No palette available</h3>
          <p>Please generate a palette first before previewing.</p>
        </div>
      `;
      return;
    }

    // Use all 5 colors for maximum variety
    const [color1, color2, color3, color4, color5] = this.currentPalette;

    // Debug: Log the colors to console
    console.log("Preview Colors:", { color1, color2, color3, color4, color5 });

    previewTitle.textContent = `Comprehensive Preview - ${
      paletteType.charAt(0).toUpperCase() + paletteType.slice(1)
    } Palette`;

    // Create a comprehensive preview showing all color combinations
    previewContent.innerHTML = `
      <div class="comprehensive-preview">
        
        <!-- Color Swatches Overview -->
        <section class="color-overview" style="background: linear-gradient(45deg, ${color1}22, ${color2}22); padding: 2rem;">
          <h2 style="color: ${color1}; text-align: center; margin-bottom: 1.5rem;">Your Color Palette in Action</h2>
          <div class="color-swatches">
            <div class="swatch-item" style="background: ${color1}; color: ${this.getContrastColor(
      color1
    )};">
              <strong>${this.getColorName(color1)}</strong><br>${color1}
            </div>
            <div class="swatch-item" style="background: ${color2}; color: ${this.getContrastColor(
      color2
    )};">
              <strong>${this.getColorName(color2)}</strong><br>${color2}
            </div>
            <div class="swatch-item" style="background: ${color3}; color: ${this.getContrastColor(
      color3
    )};">
              <strong>${this.getColorName(color3)}</strong><br>${color3}
            </div>
            <div class="swatch-item" style="background: ${color4}; color: ${this.getContrastColor(
      color4
    )};">
              <strong>${this.getColorName(color4)}</strong><br>${color4}
            </div>
            <div class="swatch-item" style="background: ${color5}; color: ${this.getContrastColor(
      color5
    )};">
              <strong>${this.getColorName(color5)}</strong><br>${color5}
            </div>
          </div>
        </section>

        <!-- Website Mockup 1: Business Theme -->
        <section class="mockup-business">
          <h3 style="color: ${color1}; text-align: center; margin: 2rem 0 1rem;">Business Website Example</h3>
          <div class="website-mockup">
            <header class="mockup-header" style="background: ${color1}; color: ${this.getContrastColor(
      color1
    )};">
              <div class="mockup-nav">
                <div class="mockup-logo">🏢 BizCorp</div>
                <nav class="mockup-nav-links">
                  <a href="#" style="color: ${this.getContrastColor(
                    color1
                  )};">Home</a>
                  <a href="#" style="color: ${this.getContrastColor(
                    color1
                  )};">Services</a>
                  <a href="#" style="color: ${this.getContrastColor(
                    color1
                  )};">About</a>
                  <a href="#" style="color: ${this.getContrastColor(
                    color1
                  )};">Contact</a>
                </nav>
              </div>
            </header>
            
            <section class="mockup-hero" style="background: linear-gradient(135deg, ${color2} 0%, ${color3} 100%); color: ${this.getContrastColor(
      color2
    )};">
              <div class="mockup-hero-content">
                <h1>Professional Solutions for Your Business</h1>
                <p>Leverage our expertise to drive your company forward with innovative strategies.</p>
                <button class="mockup-cta-btn" style="background: ${color4}; color: ${this.getContrastColor(
      color4
    )}; border: none;">
                  Get Started Today
                </button>
              </div>
            </section>
            
            <section class="mockup-content" style="background: ${color5}11; padding: 3rem 2rem;">
              <div class="mockup-content-grid">
                <div class="mockup-card" style="background: white; border-top: 4px solid ${color1}; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                  <h3 style="color: ${color2};">Consulting</h3>
                  <p style="color: ${color1};">Expert guidance for your business challenges and opportunities.</p>
                  <button style="background: ${color3}; color: ${this.getContrastColor(
      color3
    )}; padding: 0.5rem 1rem; border: none; border-radius: 4px;">Learn More</button>
                </div>
                <div class="mockup-card" style="background: white; border-top: 4px solid ${color2}; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                  <h3 style="color: ${color3};">Analytics</h3>
                  <p style="color: ${color1};">Data-driven insights to optimize your operations and growth.</p>
                  <button style="background: ${color4}; color: ${this.getContrastColor(
      color4
    )}; padding: 0.5rem 1rem; border: none; border-radius: 4px;">Explore</button>
                </div>
                <div class="mockup-card" style="background: white; border-top: 4px solid ${color3}; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                  <h3 style="color: ${color4};">Support</h3>
                  <p style="color: ${color1};">24/7 dedicated support to keep your business running smoothly.</p>
                  <button style="background: ${color5}; color: ${this.getContrastColor(
      color5
    )}; padding: 0.5rem 1rem; border: none; border-radius: 4px;">Contact</button>
                </div>
              </div>
            </section>
          </div>
        </section>

        <!-- UI Elements Showcase -->
        <section class="ui-showcase" style="background: ${color4}11; padding: 3rem 2rem;">
          <h3 style="color: ${color1}; text-align: center; margin-bottom: 2rem;">UI Elements & Components</h3>
          <div class="ui-grid">
            
            <!-- Buttons Section -->
            <div class="ui-section">
              <h4 style="color: ${color2}; margin-bottom: 1rem;">Buttons</h4>
              <div class="button-showcase">
                <button style="background: ${color1}; color: ${this.getContrastColor(
      color1
    )}; padding: 0.8rem 1.5rem; border: none; border-radius: 6px; margin: 0.25rem;">Primary</button>
                <button style="background: ${color2}; color: ${this.getContrastColor(
      color2
    )}; padding: 0.8rem 1.5rem; border: none; border-radius: 6px; margin: 0.25rem;">Secondary</button>
                <button style="background: transparent; color: ${color3}; padding: 0.8rem 1.5rem; border: 2px solid ${color3}; border-radius: 6px; margin: 0.25rem;">Outline</button>
                <button style="background: ${color4}; color: ${this.getContrastColor(
      color4
    )}; padding: 0.8rem 1.5rem; border: none; border-radius: 6px; margin: 0.25rem;">Accent</button>
              </div>
            </div>

            <!-- Cards Section -->
            <div class="ui-section">
              <h4 style="color: ${color2}; margin-bottom: 1rem;">Cards & Panels</h4>
              <div class="cards-showcase">
                <div style="background: ${color1}; color: ${this.getContrastColor(
      color1
    )}; padding: 1.5rem; border-radius: 8px; margin: 0.5rem; flex: 1;">
                  <h5 style="margin: 0 0 0.5rem 0;">Primary Card</h5>
                  <p style="margin: 0; opacity: 0.9;">Content with primary background</p>
                </div>
                <div style="background: white; color: ${color2}; padding: 1.5rem; border-radius: 8px; margin: 0.5rem; border: 2px solid ${color2}; flex: 1;">
                  <h5 style="margin: 0 0 0.5rem 0;">Bordered Card</h5>
                  <p style="margin: 0;">Content with colored border</p>
                </div>
                <div style="background: ${color3}22; color: ${color1}; padding: 1.5rem; border-radius: 8px; margin: 0.5rem; flex: 1;">
                  <h5 style="margin: 0 0 0.5rem 0;">Tinted Card</h5>
                  <p style="margin: 0;">Content with tinted background</p>
                </div>
              </div>
            </div>

            <!-- Navigation Examples -->
            <div class="ui-section">
              <h4 style="color: ${color2}; margin-bottom: 1rem;">Navigation Styles</h4>
              <div class="nav-showcase">
                <nav style="background: ${color1}; padding: 1rem; border-radius: 6px; margin-bottom: 1rem;">
                  <a href="#" style="color: ${this.getContrastColor(
                    color1
                  )}; margin-right: 1.5rem; text-decoration: none;">Home</a>
                  <a href="#" style="color: ${this.getContrastColor(
                    color1
                  )}; margin-right: 1.5rem; text-decoration: none;">Products</a>
                  <a href="#" style="color: ${this.getContrastColor(
                    color1
                  )}; margin-right: 1.5rem; text-decoration: none;">About</a>
                </nav>
                <nav style="background: white; padding: 1rem; border-radius: 6px; border: 1px solid ${color2};">
                  <a href="#" style="color: ${color2}; margin-right: 1.5rem; text-decoration: none; font-weight: 600;">Home</a>
                  <a href="#" style="color: ${color3}; margin-right: 1.5rem; text-decoration: none;">Products</a>
                  <a href="#" style="color: ${color4}; margin-right: 1.5rem; text-decoration: none;">About</a>
                </nav>
              </div>
            </div>
          </div>
        </section>

        <!-- Creative Website Example -->
        <section class="mockup-creative">
          <h3 style="color: ${color1}; text-align: center; margin: 2rem 0 1rem;">Creative Portfolio Example</h3>
          <div class="website-mockup">
            <header style="background: linear-gradient(90deg, ${color1}, ${color2}, ${color3}); padding: 1rem;">
              <h1 style="color: white; text-align: center; margin: 0; text-shadow: 0 2px 4px rgba(0,0,0,0.3);">Creative Studio</h1>
            </header>
            
            <section style="background: ${color5}; color: ${color1}; padding: 3rem 2rem; text-align: center;">
              <h2 style="color: ${color2}; margin-bottom: 1rem;">Bringing Ideas to Life</h2>
              <p style="font-size: 1.2rem; margin-bottom: 2rem;">We combine creativity with technology to create stunning visual experiences.</p>
              <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                <span style="background: ${color1}; color: ${this.getContrastColor(
      color1
    )}; padding: 0.5rem 1rem; border-radius: 20px;">#Design</span>
                <span style="background: ${color2}; color: ${this.getContrastColor(
      color2
    )}; padding: 0.5rem 1rem; border-radius: 20px;">#Development</span>
                <span style="background: ${color3}; color: ${this.getContrastColor(
      color3
    )}; padding: 0.5rem 1rem; border-radius: 20px;">#Branding</span>
                <span style="background: ${color4}; color: ${this.getContrastColor(
      color4
    )}; padding: 0.5rem 1rem; border-radius: 20px;">#Innovation</span>
              </div>
            </section>
            
            <section style="background: white; padding: 2rem;">
              <div class="portfolio-grid">
                <div style="background: ${color1}; height: 150px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: ${this.getContrastColor(
      color1
    )}; font-weight: bold;">Project Alpha</div>
                <div style="background: ${color2}; height: 150px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: ${this.getContrastColor(
      color2
    )}; font-weight: bold;">Project Beta</div>
                <div style="background: ${color3}; height: 150px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: ${this.getContrastColor(
      color3
    )}; font-weight: bold;">Project Gamma</div>
                <div style="background: ${color4}; height: 150px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: ${this.getContrastColor(
      color4
    )}; font-weight: bold;">Project Delta</div>
              </div>
            </section>
          </div>
        </section>

        <!-- Color Combinations Summary -->
        <section class="combinations-summary" style="background: linear-gradient(135deg, ${color1}11, ${color5}11); padding: 3rem 2rem;">
          <h3 style="color: ${color1}; text-align: center; margin-bottom: 2rem;">Color Combination Examples</h3>
          <div class="combinations-grid">
            <div class="combo-card" style="background: ${color1}; color: ${this.getContrastColor(
      color1
    )}; padding: 2rem; border-radius: 12px; text-align: center;">
              <h4 style="margin: 0 0 1rem 0;">Primary Focus</h4>
              <p style="margin: 0; opacity: 0.9;">Use as main brand color, headers, and primary actions</p>
            </div>
            <div class="combo-card" style="background: white; color: ${color2}; padding: 2rem; border-radius: 12px; text-align: center; border: 3px solid ${color2};">
              <h4 style="margin: 0 0 1rem 0;">Secondary Accent</h4>
              <p style="margin: 0;">Perfect for borders, highlights, and secondary elements</p>
            </div>
            <div class="combo-card" style="background: ${color3}; color: ${this.getContrastColor(
      color3
    )}; padding: 2rem; border-radius: 12px; text-align: center;">
              <h4 style="margin: 0 0 1rem 0;">Supporting Color</h4>
              <p style="margin: 0; opacity: 0.9;">Great for backgrounds, cards, and supporting content</p>
            </div>
            <div class="combo-card" style="background: ${color4}22; color: ${color1}; padding: 2rem; border-radius: 12px; text-align: center; border: 1px solid ${color4};">
              <h4 style="margin: 0 0 1rem 0;">Subtle Background</h4>
              <p style="margin: 0;">Ideal for sections, subtle highlights, and tinted areas</p>
            </div>
          </div>
        </section>

      </div>
    `;
  }

  // Helper method to determine contrasting text color
  getContrastColor(hexColor) {
    // Convert hex to RGB
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);

    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Return black for light colors, white for dark colors
    return luminance > 0.5 ? "#333333" : "#ffffff";
  }

  loadPalette(index) {
    const palette = this.savedPalettes[index];
    if (palette) {
      this.currentPalette = [...palette.colors];
      this.renderCurrentPalette();
      this.updateUI();
      this.showNotification("Palette loaded!");
    }
  }

  deletePalette(index) {
    if (confirm("Are you sure you want to delete this palette?")) {
      this.savedPalettes.splice(index, 1);
      this.saveToLocalStorage();
      this.renderSavedPalettes();
      this.showNotification("Palette deleted");
    }
  }

  clearAllPalettes() {
    if (
      confirm(
        "Are you sure you want to delete all saved palettes? This action cannot be undone."
      )
    ) {
      this.savedPalettes = [];
      this.saveToLocalStorage();
      this.renderSavedPalettes();
      this.showNotification("All palettes cleared");
    }
  }

  // Copy and Export Functions
  copyColorToClipboard(color) {
    navigator.clipboard.writeText(color).then(() => {
      this.showCopyFeedback();
    });
  }

  copyPaletteFormat(format) {
    let text = "";

    switch (format) {
      case "hex":
        text = this.currentPalette.join(", ");
        break;
      case "rgb":
        text = this.currentPalette
          .map((color) => this.hexToRgb(color))
          .join(", ");
        break;
      case "hsl":
        text = this.currentPalette
          .map((color) => this.hexToHslString(color))
          .join(", ");
        break;
    }

    navigator.clipboard.writeText(text).then(() => {
      this.showNotification(
        `${format.toUpperCase()} values copied to clipboard!`
      );
    });
  }

  exportPalettes() {
    const dataStr = JSON.stringify(this.savedPalettes, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `color-palettes-${
      new Date().toISOString().split("T")[0]
    }.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    this.showNotification("Palettes exported successfully!");
  }

  importPalettes(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedPalettes = JSON.parse(e.target.result);

        if (Array.isArray(importedPalettes)) {
          this.savedPalettes = [...this.savedPalettes, ...importedPalettes];
          this.saveToLocalStorage();
          this.renderSavedPalettes();
          this.showNotification(
            `${importedPalettes.length} palettes imported successfully!`
          );
        } else {
          throw new Error("Invalid file format");
        }
      } catch (error) {
        alert("Error importing palettes: " + error.message);
      }
    };

    reader.readAsText(file);
    event.target.value = ""; // Reset file input
  }

  // Utility Methods
  saveToLocalStorage() {
    localStorage.setItem("saved-palettes", JSON.stringify(this.savedPalettes));
  }

  updateUI() {
    const saveBtn = document.getElementById("save-palette-btn");
    const previewBtn = document.getElementById("preview-btn");
    const hasColors = this.currentPalette.length > 0;

    saveBtn.disabled = !hasColors;
    previewBtn.disabled = !hasColors;
  }

  showCopyFeedback() {
    const notification = document.createElement("div");
    notification.className = "copy-notification";
    notification.textContent = "Copied!";
    notification.style.cssText = `
      position: fixed;
      margin: auto auto;`;

    const paletteDisplay = document.getElementById("palette-display");
    paletteDisplay.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 1000);
  }

  showNotification(message) {
    // Create a temporary notification
    const notification = document.createElement("div");
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--success);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: var(--border-radius-md);
      box-shadow: var(--shadow-medium);
      z-index: 1001;
      animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.3s ease forwards";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  window.colorGenerator = new ColorPaletteGenerator();

  // Add CSS animations for notifications
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
});
