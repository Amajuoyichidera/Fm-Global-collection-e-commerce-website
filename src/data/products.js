import barca from "../assets/barca.jpeg";
import barca1 from "../assets/barca1.jpeg";
import barca2 from "../assets/barca2.jpeg";
import barca3 from "../assets/barca3.jpeg";
import barca4 from "../assets/barca4.jpeg";
import barca5 from "../assets/barca5.jpeg";
import jean from "../assets/jean.jpeg";
import jean1 from "../assets/jean1.jpeg";
import jean2 from "../assets/jean2.jpeg";
import shirt from "../assets/shirt.jpeg";
import shirt1 from "../assets/shirt1.jpeg";
import shirt2 from "../assets/shirt2.jpeg";
import short from "../assets/short.jpeg";
import short1 from "../assets/short1.jpeg";
import white_manu from "../assets/white_manu.jpeg";
import arsenal_black from "../assets/arsenal_black.jpeg";
import puma from "../assets/puma.jpeg";
import jetro from "../assets/jetro.jpeg";
import brazil from "../assets/brazil.jpeg";
import city from "../assets/city.jpeg";
import black_baggy from "../assets/black_baggy.jpeg";
import short_jean from "../assets/short_jean.jpeg";
import short_jean1 from "../assets/short_jean1.jpeg";
import army from "../assets/army.jpeg";

const products = [
  {
    id: 1,
    name: "Barca jersey",
    price: 9000,
    fallbackimage: barca,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814246/barca_gryzsn.jpg",
    tag: "Trending",
  },
  {
    id: 2,
    name: "Barca jersey",
    price: 9000,
    fallbackimage: barca1,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814261/barca1_bgbrdr.jpg",
    tag: "Best Seller",
  },
  {
    id: 3,
    name: "Barca jersey",
    price: 9000,
    fallbackimage: barca2,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814308/barca2_jtqfwk.jpg",
    tag: "New",
  },
  {
    id: 4,
    name: "barca jersey",
    price: 9000,
    fallbackimage: barca3,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814322/barca3_cqq1bn.jpg",
    tag: "Hot",
  },
  {
    id: 5,
    name: "Luxury Polo",
    price: 22000,
    fallbackimage: barca5,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814356/barca5_fnyos0.jpg",
    tag: "Trending",
  },
  {
    id: 6,
    name: "Luxury Shirt",
    price: 22000,
    fallbackimage: shirt,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814532/shirt_yx41qh.jpg",
    tag: "Trending",
  },
  {
    id: 7,
    name: "Luxury Shirt",
    price: 22000,
    fallbackimage: shirt1,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814548/shirt1_mzqdyq.jpg",
    tag: "Trending",
  },
  {
    id: 8,
    name: "Luxury Shirt",
    price: 22000,
    fallbackimage: shirt2,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814569/shirt2_arisiq.jpg",
    tag: "Trending",
  },
  {
    id: 9,
    name: "jersey",
    price: 9000,
    fallbackimage: barca4,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814335/barca4_ssi05x.jpg",
    tag: "Trending",
  },
  {
    id: 10,
    name: "Baggy jean",
    price: 22000,
    fallbackimage: jean,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814436/jean_lepfxp.jpg",
    tag: "Trending",
  },
  {
    id: 11,
    name: "Baggy jean",
    price: 24000,
    fallbackimage: jean1,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814454/jean1_j4rif2.jpg",
    tag: "Trending",
  },
  {
    id: 12,
    name: "jean",
    price: 24000,
    fallbackimage: jean2,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814473/jean2_nqpuus.jpg",
    tag: "Trending",
  },
  {
    id: 13,
    name: "luxury short jean",
    price: 28000,
    fallbackimage: short,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814584/short_xdv69y.jpg",
    tag: "Trending",
  },
  {
    id: 14,
    name: "short jean",
    price: 28000,
    fallbackimage: short1,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814626/short1_d7vko3.jpg",
    tag: "Trending",
  },
  {
    id: 15,
    name: "White Man U",
    price: 9000,
    fallbackimage: white_manu,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814639/white_manu_mkeh6w.jpg",
    tag: "Trending",
  },
  {
    id: 16,
    name: "White Brazil",
    price: 9000,
    fallbackimage: brazil,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814400/brazil_ovigu3.jpg",
    tag: "Trending",
  },
  {
    id: 17,
    name: "Arsenal Black",
    price: 9000,
    fallbackimage: arsenal_black,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814228/arsenal_black_m8qv0p.jpg",
    tag: "Trending",
  },
  {
    id: 18,
    name: "Puma off club",
    price: 9000,
    fallbackimage: puma,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814518/puma_l7efvp.jpg",
    tag: "Trending",
  },
  {
    id: 19,
    name: "Man city official",
    price: 9000,
    fallbackimage: city,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814415/city_sogtx1.jpg",
    tag: "Trending",
  },
  {
    id: 20,
    name: "Jetro Jersey",
    price: 15000,
    fallbackimage: jetro,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814495/jetro_qkqdsu.jpg",
    tag: "Trending",
  },
  {
    id: 21,
    name: "Luxury Army Short Jean",
    price: 30000,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779813632/army_btrmqc.jpg",
    tag: "Trending",
    fallbackimage: army,
  },
  {
    id: 22,
    name: "Luxury Short Jean",
    price: 15000,
    fallbackimage: short_jean,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814596/short_jean_puww3n.jpg",
    tag: "Trending",
  },
  {
    id: 23,
    name: "Luxury Short Jean",
    price: 15000,
    fallbackimage: short_jean1,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814609/short_jean1_acbl6m.jpg",
    tag: "Trending",
  },
  {
    id: 24,
    name: "Luxury Black Baggy Jean",
    price: 24000,
    fallbackimage: black_baggy,
    image:
      "https://res.cloudinary.com/drdu1vrpr/image/upload/v1779814372/black_baggy_tpp8yg.jpg",
    tag: "Trending",
  },
];

export default products;
