import { Poppins, Urbanist } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});


const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["100", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export { poppins, urbanist };