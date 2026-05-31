/**
 * Antigravity System Metrics Simulator Interface Logic
 * Implements Mobile Navigation Controls and the Input-Processing-Output (IPO) loop
 * for dynamic client-side capacity and cost calculators.
 */

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     Part 1: Mobile Navigation Event Handlers
     ========================================================================== */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const toggleNavigation = () => {
    const isOpen = navMenu.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const openMenu = () => {
    navMenu.classList.add('open');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
  };

  const closeMenu = () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  // Toggle navigation menu visibility
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleNavigation();
  });

  // Close navigation menu if user clicks outside the header container
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && e.target !== navToggle) {
      closeMenu();
    }
  });

  // Close navigation menu when responsive anchor tags are clicked
  const navLinks = navMenu.querySelectorAll('.nav-link, .nav-btn-primary');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        closeMenu();
      }
    });
  });

  // Debounced listener to reset open layout classes when resizing to desktop widths
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth >= 768 && navMenu.classList.contains('open')) {
        closeMenu();
      }
    }, 100);
  });


  /* ==========================================================================
     Part 2: Interactive Simulator IPO Loop (Input-Processing-Output)
     ========================================================================== */
  
  // Element selections
  const nodeSlider = document.getElementById('nodeSlider');
  const trafficSelect = document.getElementById('trafficSelect');
  const nodeDisplay = document.getElementById('nodeDisplay');
  const computeOutput = document.getElementById('computeOutput');
  const costOutput = document.getElementById('costOutput');
  const computeBar = document.getElementById('computeBar');
  const costBar = document.getElementById('costBar');

  /**
   * Calculator constants for arithmetic equations
   */
  const COMPUTE_PER_NODE = 4.0; // 4.0 GHz capacity allocated per active node
  const COST_PER_NODE_BASE = 12.0; // Base charge of $12.00 USD per node per month
  const MAX_NODES = 64; // Max nodes limits
  const MAX_POTENTIAL_COST = 64 * 12.0 * 10; // Max cost (64 nodes * $12 base * 10x multiplier)

  /**
   * Input-Processing-Output (IPO) controller function
   */
  const runSimulatorLoop = () => {
    // 1. INPUT: Capture and parse state from the user controls
    const activeNodes = parseInt(nodeSlider.value, 10) || 1;
    const trafficMultiplier = parseInt(trafficSelect.value, 10) || 1;

    // 2. PROCESSING: Apply core math calculations
    const computedCompute = activeNodes * COMPUTE_PER_NODE;
    const computedCost = activeNodes * COST_PER_NODE_BASE * trafficMultiplier;

    // Calculate percentage bounds for telemetry status bars
    const computePercentage = (activeNodes / MAX_NODES) * 100;
    const costPercentage = (computedCost / MAX_POTENTIAL_COST) * 100;

    // 3. OUTPUT: Write changes back to DOM elements
    nodeDisplay.textContent = activeNodes;
    computeOutput.textContent = computedCompute.toFixed(2);
    costOutput.textContent = computedCost.toFixed(2);

    // Update gauge status bar widths
    computeBar.style.width = `${computePercentage}%`;
    costBar.style.width = `${Math.max(costPercentage, 4)}%`; // Keep at least 4% visible
  };

  // Event Listeners for real-time input capture
  nodeSlider.addEventListener('input', runSimulatorLoop);
  trafficSelect.addEventListener('change', runSimulatorLoop);

  // Initialize loop values immediately on load
  runSimulatorLoop();
});
