import { z } from "zod/v4";

export const maxPromptLength = 1500;
export const maxHistoryTurns = 6;
export const maxResponseLength = 16000;

export const answerDefinition = {
  name: "Answer",
  description: "An answer card with a title, a plain-text explanation, and optional checklist items.",
  props: z.object({
    title: z.string(),
    summary: z.string(),
    steps: z.array(z.string()).max(8).optional(),
  }),
};

export const examples = [
  {
    prompt: "Plan a website launch",
    response: 'root = Answer("Website launch checklist", "Work through these checks before announcing your site.", ["Test key pages on mobile and desktop", "Submit each form and verify delivery", "Check page titles and social previews", "Confirm redirects and publish the sitemap"])',
  },
  {
    prompt: "Audit a page for accessibility",
    response: 'root = Answer("Accessibility spot check", "Start with the main tasks visitors need to complete on the page.", ["Navigate with Tab and check that focus stays visible", "Check headings and link names for clarity", "Zoom to 200% and check for clipped content", "Verify form labels and error messages"])',
  },
  {
    prompt: "Explain progressive enhancement",
    response: 'root = Answer("Progressive enhancement", "Build a working baseline with HTML, then add CSS for presentation and JavaScript for richer interactions. For example, a contact form can submit through a normal page request, then use JavaScript to show a confirmation inline when available.")',
  },
];
