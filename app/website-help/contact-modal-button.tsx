"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Modal from "@/components/modal";
import ContactFormModal from "@/components/contactFormModal";

export default function WebsiteHelpContactButton() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="buttonBlue" size="lg" className="gap-2 mt-4">
          Tell me about your website{" "}
          <ArrowRight aria-hidden="true" size={16} />
        </Button>
      </Dialog.Trigger>
      <Modal
        title="Tell me about your website"
        showFooter={false}
        className="soft-blue-gradient"
      >
        <ContactFormModal />
      </Modal>
    </Dialog.Root>
  );
}
