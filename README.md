# Metric ⇄ US Customary Converter

A comprehensive, interactive web application for converting between Metric and US Customary units across five categories: Length, Weight, Temperature, Volume, and Speed.

## Features

- **Bidirectional Conversion**: Convert from any unit to any other unit within each category
- **Real-time Updates**: Conversions update automatically as you type
- **Reference Tables**: Quick lookup tables for common conversions
- **Practical Examples**: Human-scale examples for better understanding
- **Conversion Tips**: Mental math tricks and approximation methods
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations

## Usage

Simply open `index.html` in a modern web browser. No build process or dependencies required!

1. Select a converter type from the tabs (Length, Weight, Temperature, Volume, or Speed)
2. Enter a value in the input field
3. Select the source unit from the dropdown
4. The converted value will appear automatically in the output field
5. You can change the target unit using the second dropdown

## Conversion Formulas

### Temperature
- **°F to °C**: `(°F - 32) × 5/9`
- **°C to °F**: `(°C × 9/5) + 32`

### Length
- 1 inch = 2.54 cm
- 1 foot = 30.48 cm
- 1 yard = 0.9144 m
- 1 mile = 1.609344 km

### Weight
- 1 pound = 0.453592 kg
- 1 ounce = 28.3495 g

### Volume
- 1 liter = 1.05669 quarts
- 1 cup = 236.588 ml
- 1 tablespoon = 14.7868 ml
- 1 teaspoon = 4.92892 ml

### Speed
- 1 mph = 1.609344 km/h
- 1 km/h = 0.621371 mph

## File Structure

```
metric-converter/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── converter.js    # Core conversion logic
├── app.js          # UI interactions and event handling
└── README.md       # This file
```

## Browser Support

Works in all modern browsers that support:
- ES6 modules
- CSS Grid and Flexbox
- CSS Custom Properties (variables)

## License

Free to use and modify.

