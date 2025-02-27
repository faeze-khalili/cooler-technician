module.exports = {
  env: {
    production: {
      plugins: ["transform-remove-console"], // 🚀 حذف `console.log` فقط در `production`
    },
  },
};
