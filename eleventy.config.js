module.exports = function (eleventyConfig) {
  // Copy static assets and Cloudflare Pages headers directly to dist/ without template processing
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/_headers");

  // Strip the internal "posts" collection tag so only topic tags render in templates
  eleventyConfig.addFilter("topicTags", (tags) => {
    if (!tags) return [];
    const list = Array.isArray(tags) ? tags : [tags];
    return list.filter((tag) => tag !== "posts");
  });

  // Format a Date as YYYY-MM-DD for <time datetime> attributes and visible post dates
  eleventyConfig.addFilter("isoDate", (date) => {
    if (!date) return "";
    const parsed = date instanceof Date ? date : new Date(date);
    return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10);
  });

  // Exclude draft: true pages from production builds while keeping them visible during local dev (--serve)
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  // Keep source templates in src/ and emit the Cloudflare static output in dist/
  return {
    templateFormats: ["md", "njk"],
    dir: {
      input: "src",
      output: "dist",
      includes: "_includes",
    },
  };
};
