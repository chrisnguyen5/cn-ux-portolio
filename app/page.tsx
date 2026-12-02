import Image from "next/image";
import { CompareDemo } from "@/components/CompareDemo";
import { CoverDemo } from "@/components/CoverDemo";
import { TextRevealCardPreview } from "@/components/TextRevealCardPreview";
import { AuroraBackgroundDemo } from "@/components/AuroraBackgroundDemo";
import { LinkPreviewDemo } from "@/components/LinkPreviewDemo";
import { StickyScrollRevealDemo } from "@/components/StickyScrollRevealDemo";
import { WavyBackgroundDemo } from "@/components/WavyBackgroundDemo";
import { TextGenerateEffectDemo } from "@/components/TextGenerateEffectDemo";
import { TypewriterEffectSmoothDemo } from "@/components/TypewriterEffectSmoothDemo";
import { LayoutGridDemo } from "@/components/LayoutGridDemo";
import { GlowingEffectDemo } from "@/components/GlowingEffectDemo";
import { BackgroundBoxesDemo } from "@/components/BackgroundBoxesDemo";
import { WorldMapDemo } from "@/components/WorldMapDemo";
import { BackgroundRippleEffectDemo } from "@/components/BackgroundRippleEffectsDemo";
import { HeroScrollDemo } from "@/components/HeroScrollDemo";
import { FloatingDockDemo } from "@/components/FloatingDockDemo";
import { FollowingPointerDemo } from "@/components/FollowingPointerDemo";
import { MacbookScrollDemo } from "@/components/MacbookScrollDemo";
import { EncryptedTextDemo } from "@/components/EncryptedTextDemo";
import { ThreeDMarqueeDemo } from "@/components/ThreeDMarqueeDemo";
import { TerminalDemo } from "@/components/TerminalDemo";
import { DottedGlowBackgroundDemoSecond } from "@/components/DottedGlowBackgroundDemoSecond";
import { ImagesBadgeDemoTwo } from "@/components/ImagesBadgeDemoTwo";
import { BentoGridThirdDemo } from "@/components/BentoGridThirdDemo"; 
import { AppleCardsCarouselDemo } from "@/components/AppleCardsCarouselDemo";
import { HeroParallaxDemo } from "@/components/HeroParallaxDemo";
import { BackgroundLinesDemo } from "@/components/BackgroundLinesDemo";
import { DotBackgroundDemo } from "@/components/DotBackgroundDemo";
import { SidebarDemo } from "@/components/SidebarDemo";
import { TimelineDemo } from "@/components/TimelineDemo";
import { PointerHighlightDemo } from "@/components/PointerHighlightDemo";
import { BackgroundCubesGridDemo } from "@/components/BackgroundCubesGridDemo";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { HeroSectionOne } from "@/components/HeroSectionOne";
import { BackgroundBeamsWithCollisionDemo } from "@/components/BackgroundBeamsWithCollisionDemo";
import { CloudShaderHeroDemo } from "@/components/CloudShaderDemo";
import { InfiniteMovingCardsDemo } from "@/components/InfiniteMovingCardsDemo";
import { FeyCards } from "@/blocks/fey-cards";
import { WobbleCardDemo } from "@/components/WobbleCardDemo"; 
import { FeaturesSectionDemo } from "@/components/FeaturesSectionDemo";
import { Globe3DDemoThird } from "@/components/Globe3DDemoThird";
import { ExpandableCardDemo } from "@/components/ExpandableCardDemo";
import { AnimatedTestimonialsDemo } from "@/components/AnimatedTestimonialsDemo";
import { Footer } from "@/components/Footer";



export default function Home() {
  return (
    <div className="grid  items-center justify-items-center min-h-screen pb-20">
      <main className="flex flex-col items-center sm:items-start">
      </main>
       <AuroraBackgroundDemo />
       <BackgroundBeamsWithCollisionDemo />
        <HeroParallaxDemo />
          <CloudShaderHeroDemo />
          <MacbookScrollDemo /> 
            {/* <ExpandableCardDemo /> */}
            <StickyScrollRevealDemo />
          {/* <AppleCardsCarouselDemo /> */}
          <InfiniteMovingCardsDemo />
          <HeroSectionOne />
          <FloatingDockDemo />
          <Footer />
    </div>
  );
}
