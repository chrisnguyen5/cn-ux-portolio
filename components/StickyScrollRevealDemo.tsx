"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";
import Image from "next/image";
import Link from "next/link";

const content = [
  {
    title: "Current Highlights",
    description:
      "Here at AAA, I am one of the founding team members that built our design system from the grround up. Our design system is a shared foundation of reusable components, design tokens, and clear guidelines that helps teams create consistent, " +
      "accessible interfaces without starting from scratch. Instead of redesigning buttons, forms, and navigation for every project, designers and " +
      "developers draw from a single library of tested building blocks that already reflect the brand's colors, typography, spacing, and tone. " +
      "This keeps the product feeling cohesive across web, mobile, and every screen in between, and it removes the guesswork that slows teams down.",
    content: (
     <div className="h-full w-full  flex items-center justify-center text-white">
         <Link
        href="https://4-0-design-system-official-main-812.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full"
      >
        <Image
          src="https://i.postimg.cc/NjfCh1kn/z2.png"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
        </Link>
      </div>
    ),
  },
  {
    title: "Traveler Hub",
    description:
      "Traveler Hub is a single destination where travelers plan, book, and manage every part of a trip, from flights and stays to itineraries and on-the-ground updates. The goal is to take the stress out of travel by bringing scattered tools, confirmations, and decisions into one clear, welcoming experience that works as well on a phone in an airport as it does on a laptop at home.",
    content: (
      <div className="h-full w-full  flex items-center justify-center text-white">
         <Link
        href="https://gothic-stem-10858864.figma.site"
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full"
      >
        <Image
          src="https://i.postimg.cc/bJCVwdYw/z3.png"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
        </Link>
      </div>
    ),
  },
  {
    title: "Travel HelpAssistant",
    description:
      "Finding an advisor used to mean hunting through menus, emails, and separate booking pages just to schedule a conversation and then figuring out where to continue it. This chat experience brings both steps into one place: with a single click, users can book time with an advisor and start communicating right away, with no searching, no switching tools, and no repeating themselves.",
    content: (
      <div className="h-full w-full  flex items-center justify-center text-white">
         <Link
        href="https://www.ace.aaa.com/travel/"
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full"
      >
        <Image
          src="https://i.postimg.cc/6pkWb5dp/z1.png"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
        </Link>
      </div>
    ),
  },
  {
    title: "Travel Advisor Scheduler",
    description:
      "Planning a trip is easier with expert guidance, but getting on an advisor's calendar used to mean clicking through page after page: browsing advisor lists, opening profiles, checking availability, and re-entering the same details at every step. This scheduling experience brings it all into one streamlined flow, so travelers can choose a time, confirm their appointment, and get a confirmation without ever leaving the screen they started on.",
    content: (
      <div className="h-full w-full  flex items-center justify-center text-white">
         <Link
        href="https://app.ace.aaa.com/travel/agent/scheduler?glintcmp=regular_sectiontitle_findyourhotelwithaaaatraveladvisor_scheduleappointment"
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full"
      >
        <Image
          src="https://i.postimg.cc/HLK7WgDC/z4.png"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
        </Link>
      </div>
    ),
  },
  // {
  //   title: "Design System",
  //   description:
  //     "Planning a trip is easier with expert guidance, but getting on an advisor's calendar used to mean clicking through page after page: browsing advisor lists, opening profiles, checking availability, and re-entering the same details at every step. This scheduling experience brings it all into one streamlined flow, so travelers can choose a time, confirm their appointment, and get a confirmation without ever leaving the screen they started on.",
  //   content: (
  //     <div className="h-full w-full  flex items-center justify-center text-white">
  //        <Link
  //       href="https://4-0-design-system-official-main-812.vercel.app"
  //       target="_blank"
  //       rel="noopener noreferrer"
  //       className="block h-full w-full"
  //     >
  //       <Image
  //         src="https://i.postimg.cc/HLK7WgDC/z4.png"
  //         width={300}
  //         height={300}
  //         className="h-full w-full object-cover"
  //         alt="linear board demo"
  //       />
  //       </Link>
  //     </div>
  //   ),
  // },
];
export function StickyScrollRevealDemo() {
  return (
    <div className="p-10">
      <StickyScroll content={content} />
    </div>
  );
}
