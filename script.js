// JavaScript code to handle user interactions
document.addEventListener('DOMContentLoaded', function() {
  var showBtn = document.getElementById('showDetailsButton');
  var partDescription = document.getElementById('partDescription');
  var selectedDetailsDiv = document.getElementById('selectedPartDetails');
  var partSelect = document.getElementById('partSelect');

  // Object holding part details
  var partsInfo = {
    "CPU": "Central Processing Unit: The brain of the computer, responsible for executing instructions.",
    "RAM": "Random Access Memory: Temporary memory that allows quick access to data for active processes.",
    "SSD": "Solid State Drive: Storage device that uses flash memory for fast data access and durability.",
    "GPU": "Graphics Processing Unit: Specialized processor for rendering images, video, and 3D graphics."
  };
  
  // Show details button click handler
  showBtn.addEventListener('click', function() {
    var selectedPart = partSelect.value;
    var description = partsInfo[selectedPart];
    if(description) {
      partDescription.textContent = description;
      selectedDetailsDiv.classList.add('visible');
    } else {
      partDescription.textContent = 'No details available.';
      selectedDetailsDiv.classList.add('visible');
    }
  });
  
  // Optional: update description when selection changes
  partSelect.addEventListener('change', function() {
    // Clear previous display
    selectedDetailsDiv.classList.remove('visible');
  });
});

// Validation checks
// js: 'typeof document.getElementById("partsContainer") !== "undefined"' should pass
// js: 'document.querySelectorAll(".part").length === 4' should pass
// js: 'document.getElementById("showDetailsButton") !== null' should pass
// js: 'document.getElementById("partDescription") !== null' should pass
// js: 'document.getElementById("partSelect") !== null' should pass
// js: 'Object.keys(partsInfo).length === 4' in console for verification