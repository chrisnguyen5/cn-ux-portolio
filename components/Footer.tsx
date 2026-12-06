"use client";

import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconExchange,
  IconHome,
  IconNewSection,
  IconTerminal2,
  IconFileCv,
  IconMailHeart,
  IconAppWindow
} from "@tabler/icons-react";
import Image from "next/image";

export function Footer() {
  const links = [
    
    {
      title: "GitHub",
      icon: (
        <IconBrandGithub className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://github.com/chrisnguyen5",
    },
  ];
  return (
    <div className="flex items-center justify-center w-full mt-10">
      <p className="text-xs text-neutral-600">
        Site is hand-coded without AI and 100% with 💙 by Chris Nguyen. Copyright © 2026
      </p>
    </div>
    
  );
}
