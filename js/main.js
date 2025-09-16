// Main application initialization and global settings

document.addEventListener("DOMContentLoaded", () => {
  // Initialize the application
  console.log("🎨 Color Palette Generator loaded successfully!");

  // Global error handling
  window.addEventListener("error", (e) => {
    console.error("Application error:", e.error);
  });

  // Global keyboard shortcuts info
  console.log("Keyboard shortcuts:");
  console.log("- Spacebar: Generate new palette");
  console.log("- Escape: Close modal");
  console.log("- Ctrl/Cmd + N: (Available for future features)");

  // Performance monitoring
  if ("performance" in window) {
    window.addEventListener("load", () => {
      const perfData = performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      console.log(`Page loaded in ${pageLoadTime}ms`);
    });
  }

  // Add smooth scroll behavior for better UX
  document.documentElement.style.scrollBehavior = "smooth";

  // Add focus management for better accessibility
  document.addEventListener("keydown", (e) => {
    // Tab navigation enhancement
    if (e.key === "Tab") {
      document.body.classList.add("keyboard-navigation");
    }
  });

  document.addEventListener("mousedown", () => {
    document.body.classList.remove("keyboard-navigation");
  });

  // Add CSS for keyboard navigation
  const keyboardStyle = document.createElement("style");
  keyboardStyle.textContent = `
    .keyboard-navigation *:focus {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }
    body:not(.keyboard-navigation) *:focus {
      outline: none;
    }
  `;
  document.head.appendChild(keyboardStyle);
});
