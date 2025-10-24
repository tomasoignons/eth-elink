# TailwindCSS Integration Guide ✅

This project uses **TailwindCSS** via **NativeWind** for React Native styling. The configuration has been set up and tested successfully.

## 🎨 What's Included

### TailwindCSS
- Utility-first CSS framework
- Responsive design utilities
- Color system with ETH branding
- Spacing, typography, and layout utilities

### DaisyUI Components
- Pre-built component classes
- Semantic color system
- Button, card, alert, and hero components
- Custom ETH Link theme

## 🚀 Getting Started

### Available Component Classes

#### Buttons
```jsx
<TouchableOpacity className="btn btn-primary">Primary Button</TouchableOpacity>
<TouchableOpacity className="btn btn-secondary">Secondary Button</TouchableOpacity>
<TouchableOpacity className="btn btn-outline">Outline Button</TouchableOpacity>
<TouchableOpacity className="btn btn-ghost">Ghost Button</TouchableOpacity>
```

#### Cards
```jsx
<View className="card bg-base-100 shadow-xl">
  <View className="card-body">
    <Text className="card-title">Card Title</Text>
    <Text>Card content goes here</Text>
  </View>
</View>
```

#### Alerts
```jsx
<View className="alert alert-info">Information alert</View>
<View className="alert alert-success">Success alert</View>
<View className="alert alert-warning">Warning alert</View>
<View className="alert alert-error">Error alert</View>
```

#### Hero Section
```jsx
<View className="hero bg-base-200">
  <View className="hero-content">
    <Text className="text-5xl font-bold">Hello there</Text>
  </View>
</View>
```

### Custom ETH Colors

The project includes custom ETH-themed colors:

```javascript
// Available in tailwind.config.js
colors: {
  primary: '#1976D2',      // ETH Blue
  secondary: '#FF5722',    // ETH Orange
  accent: '#FFC107',       // ETH Yellow
  success: '#4CAF50',      // Green
  warning: '#FF9800',      // Orange
  error: '#F44336',        // Red
}
```

### Layout Utilities

#### Flexbox
```jsx
<View className="flex-1">Full height</View>
<View className="flex-row justify-between items-center">Row layout</View>
<View className="flex-col items-center">Column layout</View>
```

#### Spacing
```jsx
<View className="p-4">Padding 16px</View>
<View className="m-2">Margin 8px</View>
<View className="mb-5">Margin bottom 20px</View>
<View className="space-y-2">Vertical spacing between children</View>
```

#### Sizing
```jsx
<View className="w-full h-full">Full width and height</View>
<View className="min-w-[120px]">Minimum width 120px</View>
<View className="max-w-xs">Maximum width extra small</View>
```

## 🔧 Configuration Files

### tailwind.config.js
- Main TailwindCSS configuration
- Custom color definitions
- DaisyUI theme setup
- Content paths for purging

### metro.config.js
- Metro bundler configuration for NativeWind
- CSS processing setup

### global.css
- TailwindCSS directives
- Global styles

## 📱 Component Examples

### Button Variants
```jsx
// Primary action button
<TouchableOpacity className="btn btn-primary">
  <Text className="text-white font-semibold">Select Station</Text>
</TouchableOpacity>

// Outline button for secondary actions
<TouchableOpacity className="btn btn-outline btn-sm">
  <Text className="text-primary">Clear</Text>
</TouchableOpacity>

// Ghost button for navigation
<TouchableOpacity className="btn btn-ghost">
  <Text className="text-primary">← Back</Text>
</TouchableOpacity>
```

### Responsive Cards
```jsx
<View className="card bg-base-100 shadow-xl mb-5">
  <View className="card-body">
    <Text className="card-title text-center">Next Departure</Text>
    <View className="items-center">
      <Text className="text-4xl font-bold text-primary">14:10</Text>
      <Text className="text-lg text-gray-600">in 25 minutes</Text>
    </View>
  </View>
</View>
```

### Status Alerts
```jsx
{/* Success state */}
<View className="alert alert-success">
  <Text className="text-success">Bus departing on time</Text>
</View>

{/* Warning state */}
<View className="alert alert-warning">
  <Text className="text-warning">Limited service today</Text>
</View>

{/* Error state */}
<View className="alert alert-error">
  <Text className="text-error">Service not operating</Text>
</View>
```

## 🎯 Best Practices

### 1. Use Semantic Classes
```jsx
// Good: Semantic button classes
<TouchableOpacity className="btn btn-primary">

// Avoid: Too many utility classes
<TouchableOpacity className="bg-blue-600 px-4 py-2 rounded-lg">
```

### 2. Responsive Design
```jsx
// Mobile-first responsive design
<View className="w-full md:w-1/2 lg:w-1/3">
```

### 3. Color Consistency
```jsx
// Use theme colors
<Text className="text-primary">ETH Blue</Text>
<Text className="text-secondary">ETH Orange</Text>

// Avoid: Hardcoded colors
<Text style={{color: '#1976D2'}}>Blue text</Text>
```

### 4. Component Composition
```jsx
// Combine DaisyUI components with utilities
<View className="card bg-base-100 shadow-xl rounded-2xl">
  <View className="card-body p-6">
    <Text className="card-title text-xl mb-4">Route Information</Text>
    <View className="flex-row items-center justify-between">
      <Text className="text-lg font-semibold">ETH Hönggerberg</Text>
      <Text className="text-2xl text-primary">→</Text>
      <Text className="text-lg font-semibold">Bahnhof HB</Text>
    </View>
  </View>
</View>
```

## 🔄 Migration from StyleSheet

### Before (StyleSheet)
```jsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5'
  },
  button: {
    backgroundColor: '#1976D2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  }
});

<View style={styles.container}>
  <TouchableOpacity style={styles.button}>
    <Text style={{color: 'white'}}>Button</Text>
  </TouchableOpacity>
</View>
```

### After (TailwindCSS)
```jsx
<View className="flex-1 p-5 bg-gray-100">
  <TouchableOpacity className="btn btn-primary">
    <Text className="text-white">Button</Text>
  </TouchableOpacity>
</View>
```

## 🧪 Development Tips

1. **Use the DaisyUI documentation**: [https://daisyui.com/](https://daisyui.com/)
2. **TailwindCSS cheat sheet**: [https://tailwindcheatsheet.com/](https://tailwindcheatsheet.com/)
3. **Test on multiple screen sizes** to ensure responsive design works
4. **Use the theme colors** defined in the config for consistency
5. **Combine utility classes** with DaisyUI components for maximum flexibility

## 🚨 Important Notes

- **NativeWind** translates TailwindCSS classes to React Native styles
- Some CSS features don't work in React Native (like `box-shadow`, use `shadow-*` utilities instead)
- Always test styling changes on both iOS and Android
- DaisyUI classes work best when combined with TailwindCSS utilities