// Class prices shown on the website
// *********************************
// Rendered by the server, so the amounts are part of the HTML itself and are
// visible without JavaScript (search engines, link previews, readers).
function price(list, sale) {
  return { list: list, sale: sale, discount: "-50%" };
}

module.exports = {
  // Level 1: home page
  level1: {
    single: price("$1,300", "$650"),
    couple: price("$2,000", "$1,000"),
  },
  // Level 2+: salsa page
  salsa: {
    single: price("$1,300", "$650"),
    couple: price("$2,000", "$1,000"),
  },
  // Level 2+: bachata page
  bachata: {
    single: price("$1,000", "$500"),
    couple: price("$1,600", "$800"),
  },
};
