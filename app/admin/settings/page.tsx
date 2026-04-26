import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { env, isGhlConfigured, isSupabaseConfigured } from "@/lib/env";
import { siteConfig } from "@/lib/content/site";

const futureImprovements = [
  "Online payments",
  "Membership packages",
  "Loyalty points",
  "SMS reminders",
  "Email reminders",
  "AI booking assistant",
  "Package session tracking",
  "Consent forms",
  "Digital waivers",
  "Client portal",
  "Before/after image gallery",
  "Staff commission reports"
];

export default function SettingsPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
      <Card>
        <p className="section-eyebrow">Settings</p>
        <h1 className="mt-3 font-heading text-5xl text-foreground">Business and integration status</h1>
        <div className="mt-6 grid gap-4">
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="font-semibold text-foreground">{siteConfig.businessName}</p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{siteConfig.location}</p>
            <p className="text-sm text-muted-foreground">
              {siteConfig.phoneDisplay} • {siteConfig.email}
            </p>
          </div>
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="font-semibold text-foreground">Supabase</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge>{isSupabaseConfigured ? "Configured" : "Not configured"}</Badge>
              {env.supabaseUrl ? <Badge>URL present</Badge> : null}
              {env.supabaseAnonKey ? <Badge>Anon key present</Badge> : null}
            </div>
          </div>
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="font-semibold text-foreground">GoHighLevel</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge>{isGhlConfigured ? "Configured" : "Not configured"}</Badge>
              {env.ghlCalendarId ? <Badge>Calendar ID present</Badge> : null}
              {env.ghlPipelineId ? <Badge>Pipeline ID present</Badge> : null}
            </div>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Local booking saves should continue even if GHL credentials are absent or an external sync fails.
            </p>
          </div>
        </div>
      </Card>
      <Card>
        <p className="section-eyebrow">Future improvements</p>
        <h2 className="mt-3 font-heading text-5xl text-foreground">Roadmap TODOs</h2>
        <div className="mt-6 grid gap-3">
          {futureImprovements.map((item) => (
            <div key={item} className="rounded-2xl bg-[rgba(255,250,246,0.86)] px-4 py-4 text-sm text-muted-foreground">
              TODO: {item}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
