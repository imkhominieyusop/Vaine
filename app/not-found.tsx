import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="page-shell flex min-h-[60vh] items-center justify-center">
      <Card className="max-w-xl text-center">
        <p className="section-eyebrow">Not Found</p>
        <h1 className="mt-4 font-heading text-5xl text-foreground">This page is not available.</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Head back to the homepage to continue exploring services, booking options, and the clinic dashboard.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">Return Home</Link>
        </Button>
      </Card>
    </div>
  );
}
