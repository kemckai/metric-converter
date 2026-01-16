/**
 * Core conversion functions for Metric ⇄ US Customary units
 * All conversions use precise formulas for accuracy
 */

// Conversion constants
const LENGTH_CONVERSIONS = {
    // Base unit: meters
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,      // 1 inch = 2.54 cm = 0.0254 m
    ft: 0.3048,      // 1 foot = 30.48 cm = 0.3048 m
    yd: 0.9144,      // 1 yard = 0.9144 m
    mi: 1609.344     // 1 mile = 1.609344 km = 1609.344 m
};

const WEIGHT_CONVERSIONS = {
    // Base unit: kilograms
    g: 0.001,
    kg: 1,
    oz: 0.0283495,   // 1 ounce = 28.35 g = 0.0283495 kg
    lb: 0.453592     // 1 pound = 0.453592 kg
};

const VOLUME_CONVERSIONS = {
    // Base unit: liters
    ml: 0.001,
    l: 1,
    tsp: 0.00492892, // 1 teaspoon = 4.92892 ml = 0.00492892 l
    tbsp: 0.0147868, // 1 tablespoon = 14.7868 ml = 0.0147868 l
    cup: 0.236588,   // 1 cup = 236.588 ml = 0.236588 l
    floz: 0.0295735, // 1 fl oz = 29.5735 ml = 0.0295735 l
    qt: 0.946353     // 1 quart = 946.353 ml = 0.946353 l
};

/**
 * Convert length from one unit to another
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit (cm, m, km, in, ft, yd, mi)
 * @param {string} toUnit - Target unit (cm, m, km, in, ft, yd, mi)
 * @returns {number} Converted value
 */
export function convertLength(value, fromUnit, toUnit) {
    if (value === '' || value === null || isNaN(value)) {
        return '';
    }
    
    const valueNum = parseFloat(value);
    if (isNaN(valueNum)) return '';
    
    // Convert to base unit (meters), then to target unit
    const valueInMeters = valueNum * LENGTH_CONVERSIONS[fromUnit];
    const result = valueInMeters / LENGTH_CONVERSIONS[toUnit];
    
    return roundResult(result);
}

/**
 * Convert weight/mass from one unit to another
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit (g, kg, oz, lb)
 * @param {string} toUnit - Target unit (g, kg, oz, lb)
 * @returns {number} Converted value
 */
export function convertWeight(value, fromUnit, toUnit) {
    if (value === '' || value === null || isNaN(value)) {
        return '';
    }
    
    const valueNum = parseFloat(value);
    if (isNaN(valueNum)) return '';
    
    // Convert to base unit (kilograms), then to target unit
    const valueInKg = valueNum * WEIGHT_CONVERSIONS[fromUnit];
    const result = valueInKg / WEIGHT_CONVERSIONS[toUnit];
    
    return roundResult(result);
}

/**
 * Convert temperature from Celsius to Fahrenheit or vice versa
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit (C or F)
 * @param {string} toUnit - Target unit (C or F)
 * @returns {number} Converted value
 */
export function convertTemperature(value, fromUnit, toUnit) {
    if (value === '' || value === null || isNaN(value)) {
        return '';
    }
    
    const valueNum = parseFloat(value);
    if (isNaN(valueNum)) return '';
    
    if (fromUnit === toUnit) {
        return valueNum;
    }
    
    let result;
    if (fromUnit === 'F' && toUnit === 'C') {
        // °F to °C: (°F - 32) × 5/9
        result = (valueNum - 32) * (5 / 9);
    } else if (fromUnit === 'C' && toUnit === 'F') {
        // °C to °F: (°C × 9/5) + 32
        result = (valueNum * (9 / 5)) + 32;
    } else {
        return '';
    }
    
    return roundResult(result, 1);
}

/**
 * Convert volume from one unit to another
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit (ml, l, tsp, tbsp, cup, floz, qt)
 * @param {string} toUnit - Target unit (ml, l, tsp, tbsp, cup, floz, qt)
 * @returns {number} Converted value
 */
export function convertVolume(value, fromUnit, toUnit) {
    if (value === '' || value === null || isNaN(value)) {
        return '';
    }
    
    const valueNum = parseFloat(value);
    if (isNaN(valueNum)) return '';
    
    // Convert to base unit (liters), then to target unit
    const valueInLiters = valueNum * VOLUME_CONVERSIONS[fromUnit];
    const result = valueInLiters / VOLUME_CONVERSIONS[toUnit];
    
    return roundResult(result);
}

/**
 * Convert speed from one unit to another
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit (kmh or mph)
 * @param {string} toUnit - Target unit (kmh or mph)
 * @returns {number} Converted value
 */
export function convertSpeed(value, fromUnit, toUnit) {
    if (value === '' || value === null || isNaN(value)) {
        return '';
    }
    
    const valueNum = parseFloat(value);
    if (isNaN(valueNum)) return '';
    
    if (fromUnit === toUnit) {
        return valueNum;
    }
    
    let result;
    if (fromUnit === 'kmh' && toUnit === 'mph') {
        // km/h to mph: multiply by 0.621371
        result = valueNum * 0.621371;
    } else if (fromUnit === 'mph' && toUnit === 'kmh') {
        // mph to km/h: multiply by 1.609344
        result = valueNum * 1.609344;
    } else {
        return '';
    }
    
    return roundResult(result, 1);
}

/**
 * Round result to appropriate number of decimal places
 * @param {number} value - Value to round
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {number} Rounded value
 */
function roundResult(value, decimals = 2) {
    if (isNaN(value) || !isFinite(value)) {
        return '';
    }
    
    // For very small numbers, use more precision
    if (Math.abs(value) < 0.01 && value !== 0) {
        return parseFloat(value.toFixed(6));
    }
    
    // For very large numbers, use fewer decimals
    if (Math.abs(value) > 1000) {
        return parseFloat(value.toFixed(1));
    }
    
    return parseFloat(value.toFixed(decimals));
}

