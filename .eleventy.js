const crypto = require("crypto");
const fs = require("fs");

module.exports = function (eleventyConfig) {
  // Pass through static assets
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/files");
  eleventyConfig.addPassthroughCopy("src/CNAME");

  // Gives the stylesheet a new address whenever it changes, so browsers never use an old copy
  eleventyConfig.addGlobalData("cssVersion", () =>
    crypto
      .createHash("md5")
      .update(fs.readFileSync("src/assets/css/style.css"))
      .digest("hex")
      .slice(0, 8)
  );

  // Data files: ignore a leftover comma after the last item, so it can't break the site
  eleventyConfig.addDataExtension("json", (text) =>
    JSON.parse(
      text.replace(/"(?:\\.|[^"\\])*"|,(?=\s*[}\]])/g, (m) => (m === "," ? "" : m))
    )
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
  };
};
