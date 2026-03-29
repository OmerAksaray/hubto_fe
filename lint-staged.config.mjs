export default {
  '*.{ts,tsx}': [
    'eslint --fix',
    () => 'npm run typecheck',
  ],
}
