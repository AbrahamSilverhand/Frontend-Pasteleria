const webpackConfig = require("./webpack.test.cjs");

module.exports = function (config) {
  config.set({
    frameworks: ["jasmine"],
    files: [
      "src/setupTests.js",
      "src/**/*.spec.jsx",
      "src/**/*.spec.js",
    ],
    preprocessors: {
      "src/**/*.spec.jsx": ["webpack"],
      "src/**/*.spec.js": ["webpack"],
    },
    webpack: webpackConfig,
    reporters: ["progress", "kjhtml", "coverage"],
    coverageReporter: {
      dir: "coverage",
      reporters: [{ type: "html" }, { type: "text-summary" }],
    },
    browsers: ["ChromeHeadless"],
    singleRun: true,
    client: {
      clearContext: false,
    },
    plugins: [
      require("karma-jasmine"),
      require("karma-chrome-launcher"),
      require("karma-jasmine-html-reporter"),
      require("karma-webpack"),
      require("karma-coverage"),
    ],
  });
};
