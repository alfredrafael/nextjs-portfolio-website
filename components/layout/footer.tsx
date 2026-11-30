import { Container } from "@/components/craft";
import Logo from "@/components/icons/logo";
import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer className="p-2">
      <Container className="border-t not-prose">
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          &copy;
          <span role="img" aria-label={siteConfig.author_name} className="flex">
            <Logo />
          </span>
          <span className="text-xs">{new Date().getFullYear()}</span>
        </span>
      </Container>
    </footer>
  );
}
