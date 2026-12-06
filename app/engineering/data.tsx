import type { ReactNode } from "react";
import {
  Accessibility,
  Banknote,
  BriefcaseBusiness,
  Code2,
  FileCheck2,
  FileLock2,
  Globe,
  IdCard,
  MessageCircle,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export const faqItems: {
  icon: LucideIcon;
  title: string;
  description: ReactNode;
}[] = [
  {
    icon: IdCard,
    title: "Are you a U.S. citizen?",
    description: (
      <>
        <strong>Yes</strong>, I'm a U.S. citizen and a proud U.S. Army veteran.
      </>
    ),
  },
  {
    icon: FileCheck2,
    title: "Will you 'now or in the future' require sponsorship?",
    description: (
      <>
        <strong>No</strong>. I don't require sponsorship, not now nor in the
        future.
      </>
    ),
  },
  {
    icon: MessageCircle,
    title: "What are your preferred pronouns?",
    description: (
      <>
        <strong>Nope</strong>, normal! The way we used to talk to each other
        back in the 90's, 2000's, and the early 2010's.
      </>
    ),
  },
  {
    icon: BriefcaseBusiness,
    title: "Have you worked for our company before?",
    description: (
      <>
        <strong>No</strong>. No. If I did, ya'll would know from my résumé; it
        lists every company I've worked for.{" "}
      </>
    ),
  },
  {
    icon: FileLock2,
    title: "Are you subject to a non-compete agreement?",
    description: (
      <>
        <strong>No</strong>. I am not subject to any non-compete agreements.
      </>
    ),
  },
  {
    icon: Globe,
    title: "Are you eligible to work in the country you are applying?",
    description: (
      <>
        <strong>Yes</strong>. I avoid applying to countries where I am not
        eligible.
      </>
    ),
  },
  {
    icon: UsersRound,
    title: "Do you have any relatives working at our company?",
    description: (
      <>
        <strong>No</strong>. I do not have any relatives working at any company
        I am interested in. If I did, I would disclose it.
      </>
    ),
  },
  {
    icon: Banknote,
    title: "What are your salary expectations?",
    description: (
      <>
        <strong>It depends</strong> on the role, responsibilities, and overall
        compensation package. Let's talk!
      </>
    ),
  },
  {
    icon: Code2,
    title: "What front-end technologies do you work with?",
    description: (
      <>
        I use React, Next.js, and TypeScript to build reusable components and
        connect interfaces to APIs. I also have experience building publishing
        tools in WordPress.
      </>
    ),
  },
  {
    icon: Accessibility,
    title: "Do you have experience with web accessibility?",
    description: (
      <>
        <strong>Yes</strong>. At MIT, I supported accessibility requirements
        while modernizing interfaces across more than 30 WordPress sites.
      </>
    ),
  },
];
