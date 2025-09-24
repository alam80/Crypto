module.exports = {
  presets: ['@react-native/babel-preset'], // updated preset
  plugins: [
    'react-native-reanimated/plugin', // 👈 must stay last
  ],
};
