import { LeadUpdateForm } from "@/components/admin/lead-update-form";
import { StatusPill } from "@/components/shared/status-pill";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { getLeads } from "@/lib/server/clinic-data";

export default async function LeadsPage({
  searchParams
}: {
  searchParams?: Promise<{ status?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const leads = await getLeads(params.status);

  return (
    <div className="grid gap-6">
      <Card>
        <p className="section-eyebrow">Leads</p>
        <h1 className="mt-3 font-heading text-5xl text-foreground">Pipeline and follow-up management</h1>
        <form className="mt-6">
          <select
            name="status"
            defaultValue={params.status}
            className="h-11 rounded-full border border-[color:rgba(188,164,146,0.18)] bg-white/80 px-4 text-sm"
          >
            <option value="">All lead statuses</option>
            <option value="New Lead">New Lead</option>
            <option value="Contacted">Contacted</option>
            <option value="Booked">Booked</option>
            <option value="No Response">No Response</option>
            <option value="Follow-up">Follow-up</option>
            <option value="Won">Won</option>
            <option value="Lost">Lost</option>
          </select>
          <button type="submit" className="ml-3 h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">
            Apply
          </button>
        </form>
      </Card>

      {!leads.length ? (
        <EmptyState
          title="No leads in this view"
          description="Lead submissions from the website and manual follow-up activity will appear here."
        />
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeaderCell>Lead</TableHeaderCell>
                  <TableHeaderCell>Source</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell>Follow-up</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {leads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell>
                      <p className="font-semibold text-foreground">{lead.clientName}</p>
                      <p className="text-xs text-muted-foreground">{lead.serviceInterest}</p>
                    </TableCell>
                    <TableCell>{lead.source}</TableCell>
                    <TableCell>
                      <StatusPill value={lead.status} />
                    </TableCell>
                    <TableCell className="min-w-[220px]">
                      <LeadUpdateForm
                        leadId={lead.id}
                        defaultStatus={lead.status}
                        defaultNotes={lead.notes}
                        defaultFollowUpDate={lead.followUpDate}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      )}
    </div>
  );
}
