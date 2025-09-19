module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'nativewind/babel',
      {
        mode: 'transformOnly',
        ignore: ['node_modules/**'],
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
