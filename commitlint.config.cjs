module.exports = {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'body-min-lines': (parsed, _when, value) => {
          const bodyLines = (parsed.body ?? '')
            .split(/\r?\n/)
            .filter((line) => line.trim().length > 0);

          return [
            bodyLines.length >= value,
            `body must contain at least ${value} non-empty lines`,
          ];
        },
      },
    },
  ],
  rules: {
    'subject-empty': [2, 'never'],
    'body-empty': [2, 'never'],
    'body-min-lines': [2, 'always', 2],
  },
};
