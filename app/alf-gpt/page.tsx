import { Container } from "@/components/craft";
import SecondaryPageHeader from "@/components/secondaryPageHeader";
import type { Metadata } from "next";
import { connection } from "next/server";
import { AlfPlayground } from "./playground";
import { defaultModel } from "./usage";

export const metadata: Metadata = {
  title: "ALF-GPT",
  description: "Try generative interfaces built with OpenUI Lang.",
  alternates: { canonical: "/alf-gpt" },
};

export default async function AlfGptPage() {
  await connection();
  return (
    <main className="soft-blue-gradient">
      <SecondaryPageHeader
        imgSrc="https://www.alfredorafael.com/wp-content/uploads/2026/12/pexels-dkomov-34803990-scaled.jpg"
        title="ALF-GPT"
        subtitle="Ask a question and explore answers as interactive cards and checklists built with OpenUI."
      />
      <Container className="py-12 sm:py-16">
        <AlfPlayground
          liveEnabled={Boolean(process.env.ALF_GPT_OPENAI_API_KEY)}
          model={process.env.ALF_GPT_OPENAI_MODEL || defaultModel}
        />
      </Container>
    </main>
  );
}
