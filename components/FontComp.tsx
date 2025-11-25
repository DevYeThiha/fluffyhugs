// components/FontComp.tsx
import { Poppins, Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// Import your custom Soligant font
// const soligant = localFont({
//   src: "../fonts/Soligant.woff2",
//   variable: "--font-soligant",
//   display: "swap",
// });

type IProps = {
  children: React.ReactNode | React.ReactNode[];
};

const FontComp: React.FC<IProps> = ({ children }) => {
  return (
    <div className={`${poppins.variable} ${spaceGrotesk.variable} font-sans`}>
      {children}
    </div>
  );
};

export default FontComp;