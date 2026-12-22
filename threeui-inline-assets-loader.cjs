// Preserve embedded data URLs that webpack 5 otherwise treats as asset modules.
module.exports = function inlineThreeUIAssets(source) {
  return source
    .replace(/new URL\(("data:[^"]+"), import\.meta\.url\)\.href/g, "$1")
    .replace(/P\.outputEncoding = S\.sRGBEncoding/g, 'P.outputColorSpace = "srgb"')
    .replace(/e\.encoding = S\.sRGBEncoding/g, 'e.colorSpace = "srgb"')
    .replace(/S\.sRGBEncoding/g, "3001");
};
