module.exports = function (eleventyConfig) {
  // Statiska filer kopieras orörda från src/ till dist/
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/_headers");

  // Dölj den interna samlingstaggen "posts" när ämnen skrivs ut
  eleventyConfig.addFilter("topicTags", (tags) => {
    if (!tags) return [];
    const list = Array.isArray(tags) ? tags : [tags];
    return list.filter((tag) => tag !== "posts");
  });

  // Hoppa över utkast (draft: true) vid skarpt bygge, men visa lokalt under dev
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  return {
    templateFormats: ["md", "njk"],
    dir: {
      input: "src",
      output: "dist",
      includes: "_includes",
    },
  };
};