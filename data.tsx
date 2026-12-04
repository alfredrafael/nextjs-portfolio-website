import type { ReactNode } from "react";
import {
  Accessibility,
  BriefcaseBusiness,
  Code2,
  DollarSign,
  IdCard,
  MessageCircle,
  ShieldCheck,
  Users2,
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
    icon: ShieldCheck,
    title: "Will you need sponsorship now, or in the future?",
    description: <>No. I don't require sponsorship 'now or in the future'.</>,
  },
  {
    icon: MessageCircle,
    title: "What are your preferred pronouns?",
    description: (
      <>
        Normal. The way we used to talk to each other back in the 90's, 2000's,
        and the early 2010's.
      </>
    ),
  },
  {
    icon: BriefcaseBusiness,
    title: "Have you worked for our company before?",
    description: (
      <>
        No. If I did, ya'll would know from my résumé; it lists every company
        I've worked for.{" "}
      </>
    ),
  },
  {
    icon: Users2,
    title: "Are you subject to a non-compete agreement?",
    description: <>No. I am not subject to any non-compete agreements.</>,
  },
  {
    icon: Users2,
    title: "Are you eligible to work in the country you are applying?",
    description: (
      <>Yes. I avoid applying to countries where I am not eligible.</>
    ),
  },
  {
    icon: Code2,
    title: "Do you have any relatives working at our company?",
    description: (
      <>
        No. I do not have any relatives working at any company I am interested
        in. If I did, I would disclose it.
      </>
    ),
  },
  {
    icon: DollarSign,
    title: "What are your salary expectations?",
    description: (
      <>
        It depends on the role, responsibilities, and overall compensation
        package. I'll be happy to take a paycut for the right opportunity.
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
        Yes. At MIT, I supported accessibility requirements while modernizing
        interfaces across more than 30 WordPress sites.
      </>
    ),
  },
];
