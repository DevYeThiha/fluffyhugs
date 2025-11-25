import ImageComp from "@/components/ImageComp";
import LoadingScreen from "@/components/LoadingSection";
import { cn } from "@/utils";
import Image from "next/image";


export default function Home() {
  return (
    <main className="w-screen min-h-screen flex-center">
      <LoadingScreen/>
    </main>
  );
}
