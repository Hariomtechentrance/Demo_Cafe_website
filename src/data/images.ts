/** Curated Unsplash photo IDs, sized consistently for menu card thumbnails. */
function unsplash(id: string, width = 800) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;
}

export const dishImages = {
  espressoCup: unsplash("1579992357154-faf4bde95b3d"),
  latteArt: unsplash("1529892485617-25f63cd7b1e9"),
  pourOver: unsplash("1495862433577-132cf20d7902"),
  flatWhite: unsplash("1502462041640-b3d7e50d0662"),
  coldBrew: unsplash("1549652127-2e5e59e86a7a"),
  nitroDraft: unsplash("1504753793650-d4a2b783c15e"),
  icedLatte: unsplash("1592663527359-cf6642f54cff"),
  croissant: unsplash("1623334044303-241021148842"),
  cinnamonBun: unsplash("1645995575875-ea6511c9d127"),
  chocolateCookie: unsplash("1499636136210-6f4ee915583e"),
  glazedDonut: unsplash("1570727624862-3008fe67a6be"),
  chocolateCake: unsplash("1517427294546-5aa121f68e8a"),
  granolaBowl: unsplash("1654923064926-be7e64267a31"),
  espressoMartini: unsplash("1514651029128-173d2e6ea851"),
  redWine: unsplash("1510812431401-41d2bd2722f3"),
  oldFashioned: unsplash("1587223962930-cb7f31384c19"),
  cafeInterior: unsplash("1567880905822-56f8e06fe630", 1600),
  roastedBeans: unsplash("1447933601403-0c6688de566e", 400),
  indoorPlant: unsplash("1566204773863-cf63e6d4ab88", 400),
};
