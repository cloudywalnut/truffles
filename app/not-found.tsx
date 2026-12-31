import Link from "next/link";
import { PageHead } from "@/components/ui/PageHead";

export default function NotFound() {
  return (
    <PageHead title="This page is not here" className="missing">
      The address may have changed. <Link href="/work">See the work</Link> or <Link href="/">go to the home page</Link>.
    </PageHead>
  );
}
