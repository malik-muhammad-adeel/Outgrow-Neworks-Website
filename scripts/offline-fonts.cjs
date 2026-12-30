// Test-only fixture. This does not verify production Google Fonts downloads.
module.exports = new Proxy({}, { get: (_, url) => {
  if (typeof url !== 'string') return undefined;
  const family = url.includes('Plus+Jakarta') ? 'Plus Jakarta Sans' : 'Inter';
  return `@font-face { font-family: '${family}'; src: local('Arial'); font-style: normal; font-weight: 100 900; font-display: swap; }`;
} });
