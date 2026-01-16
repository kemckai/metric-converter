/**
 * Main application logic for Metric ⇄ US Customary Converter
 * Handles tab switching, input events, and real-time conversions
 */

import {
    convertLength,
    convertWeight,
    convertTemperature,
    convertVolume,
    convertSpeed
} from './converter.js';

// Tab management
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

// Initialize tabs
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all tabs and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
        
        // Clear inputs when switching tabs
        clearAllInputs();
    });
});

// Length converter
const lengthInput = document.getElementById('length-input');
const lengthFrom = document.getElementById('length-from');
const lengthTo = document.getElementById('length-to');
const lengthOutput = document.getElementById('length-output');

function updateLengthConversion() {
    const value = lengthInput.value;
    const fromUnit = lengthFrom.value;
    const toUnit = lengthTo.value;
    
    const result = convertLength(value, fromUnit, toUnit);
    lengthOutput.value = result !== '' ? result : '';
}

lengthInput.addEventListener('input', updateLengthConversion);
lengthFrom.addEventListener('change', updateLengthConversion);
lengthTo.addEventListener('change', updateLengthConversion);

// Weight converter
const weightInput = document.getElementById('weight-input');
const weightFrom = document.getElementById('weight-from');
const weightTo = document.getElementById('weight-to');
const weightOutput = document.getElementById('weight-output');

function updateWeightConversion() {
    const value = weightInput.value;
    const fromUnit = weightFrom.value;
    const toUnit = weightTo.value;
    
    const result = convertWeight(value, fromUnit, toUnit);
    weightOutput.value = result !== '' ? result : '';
}

weightInput.addEventListener('input', updateWeightConversion);
weightFrom.addEventListener('change', updateWeightConversion);
weightTo.addEventListener('change', updateWeightConversion);

// Temperature converter
const tempInput = document.getElementById('temp-input');
const tempFrom = document.getElementById('temp-from');
const tempTo = document.getElementById('temp-to');
const tempOutput = document.getElementById('temp-output');

function updateTemperatureConversion() {
    const value = tempInput.value;
    const fromUnit = tempFrom.value;
    const toUnit = tempTo.value;
    
    const result = convertTemperature(value, fromUnit, toUnit);
    tempOutput.value = result !== '' ? result : '';
}

tempInput.addEventListener('input', updateTemperatureConversion);
tempFrom.addEventListener('change', updateTemperatureConversion);
tempTo.addEventListener('change', updateTemperatureConversion);

// Volume converter
const volumeInput = document.getElementById('volume-input');
const volumeFrom = document.getElementById('volume-from');
const volumeTo = document.getElementById('volume-to');
const volumeOutput = document.getElementById('volume-output');

function updateVolumeConversion() {
    const value = volumeInput.value;
    const fromUnit = volumeFrom.value;
    const toUnit = volumeTo.value;
    
    const result = convertVolume(value, fromUnit, toUnit);
    volumeOutput.value = result !== '' ? result : '';
}

volumeInput.addEventListener('input', updateVolumeConversion);
volumeFrom.addEventListener('change', updateVolumeConversion);
volumeTo.addEventListener('change', updateVolumeConversion);

// Speed converter
const speedInput = document.getElementById('speed-input');
const speedFrom = document.getElementById('speed-from');
const speedTo = document.getElementById('speed-to');
const speedOutput = document.getElementById('speed-output');

function updateSpeedConversion() {
    const value = speedInput.value;
    const fromUnit = speedFrom.value;
    const toUnit = speedTo.value;
    
    const result = convertSpeed(value, fromUnit, toUnit);
    speedOutput.value = result !== '' ? result : '';
}

speedInput.addEventListener('input', updateSpeedConversion);
speedFrom.addEventListener('change', updateSpeedConversion);
speedTo.addEventListener('change', updateSpeedConversion);

// Clear all inputs when switching tabs
function clearAllInputs() {
    lengthInput.value = '';
    lengthOutput.value = '';
    weightInput.value = '';
    weightOutput.value = '';
    tempInput.value = '';
    tempOutput.value = '';
    volumeInput.value = '';
    volumeOutput.value = '';
    speedInput.value = '';
    speedOutput.value = '';
}

// Allow proper number input (including negatives and decimals)
const numberInputs = document.querySelectorAll('input[type="number"]');
numberInputs.forEach(input => {
    input.addEventListener('keydown', (e) => {
        // Allow: backspace, delete, tab, escape, enter, decimal point, minus sign
        if ([46, 8, 9, 27, 13, 110, 190, 189, 109].indexOf(e.keyCode) !== -1 ||
            // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
            (e.keyCode === 65 && e.ctrlKey === true) ||
            (e.keyCode === 67 && e.ctrlKey === true) ||
            (e.keyCode === 86 && e.ctrlKey === true) ||
            (e.keyCode === 88 && e.ctrlKey === true) ||
            // Allow: home, end, left, right
            (e.keyCode >= 35 && e.keyCode <= 39)) {
            return;
        }
        // Ensure that it is a number and stop the keypress
        if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
            e.preventDefault();
        }
    });
});

