import { StaffEditorForm } from "@/components/admin/staff-editor-form";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getStaffList } from "@/lib/server/clinic-data";

export default async function StaffPage({
  searchParams
}: {
  searchParams?: Promise<{ edit?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const { staff } = await getStaffList();
  const editableStaff = staff.find((item) => item.id === params.edit);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.84fr_1.16fr]">
      <StaffEditorForm initialStaff={editableStaff} />
      <div className="grid gap-5">
        <Card>
          <p className="section-eyebrow">Staff</p>
          <h1 className="mt-3 font-heading text-5xl text-foreground">Team scheduling and specialties</h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Staff profiles are used in the public booking flow and operational views for appointment assignment.
          </p>
        </Card>
        <div className="grid gap-5 md:grid-cols-2">
          {staff.map((member) => (
            <a key={member.id} href={`/admin/staff?edit=${member.id}`}>
              <Card className="h-full">
                <div className={`rounded-[26px] bg-gradient-to-br ${member.color} p-5`}>
                  <p className="font-heading text-4xl text-foreground">{member.fullName}</p>
                  <p className="mt-2 text-sm text-foreground/80">{member.title}</p>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{member.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {member.specialties.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
