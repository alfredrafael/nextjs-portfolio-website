// Craft Imports
import { Container } from "@/components/craft";
import { ContactForm } from "@/components/contactForm";
import ContactInfo from "@/components/contactInfo";
import SecondaryPageHeader from "@/components/secondaryPageHeader";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

const thumbnail = {
  url: "https://www.alfredorafael.com/wp-content/uploads/2026/01/pexels-nimlo-4509131-scaled.jpg",
  alt: "Get in touch with Alfredo R. Pabon",
};

const title = "Get in Touch | Alfredo R. Pabon";
const description =
  "I'm available for freelance projects and other opportunities. Reach out to discuss how we can collaborate!";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    siteName: siteConfig.site_name,
    title,
    description,
    images: [thumbnail],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [thumbnail],
  },
};

export default function Contact() {
  return (
    <>
      <SecondaryPageHeader
        title="Get in Touch"
        subtitle={
          <>
            <span className="mt-10 block">
              I'm available for freelance projects and other opportunities.{" "}
              <br />
              Reach out to discuss how we can collaborate!
            </span>
          </>
        }
        imgSrc="https://www.alfredorafael.com/wp-content/uploads/2026/12/pexels-silverkblack-39219481-flipped-scaled.png"
      />

      <Container>
        <div className="flex flex-col md:flex-row md:gap-8 lg:gap-10 py-4">
          <div className="order-2 md:order-1">
            <ContactForm />
          </div>
          <div className="order-1 md:order-2 mb-5 md:mb-0 md:w-1/2 lg:w-2/5">
            <ContactInfo />
          </div>
        </div>
      </Container>
    </>
  );
}
