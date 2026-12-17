import { AppShell, Avatar, Btn, PageHeader, SelectField } from "../kit";
import { MIcon } from "../icons";
import { Badge, InputBox, SmallBtn, sheet } from "./ops-kit";

/* The Team page: invite by email with a role, the people on the project with their roles, and the
   invites still waiting. The invite form's role list is open, showing the five roles you can give
   someone, including the masked agent role. */

type Member = { name: string; email: string; role: string };

const MEMBERS: Member[] = [
  { name: "Alex Morgan", email: "alex.morgan@brightwaterhome.example", role: "Owner" },
  { name: "Maya Collins", email: "maya.collins@brightwaterhome.example", role: "Admin" },
  { name: "Sam Ortega", email: "sam.ortega@brightwaterhome.example", role: "Admin" },
  { name: "Casey Marlow", email: "casey.marlow@brightwaterhome.example", role: "Editor" },
  { name: "Jamie Okafor", email: "jamie.okafor@brightwaterhome.example", role: "Viewer" },
  { name: "Taylor Brooks", email: "taylor.brooks@brightwaterhome.example", role: "Agent" },
  { name: "Riley Chen", email: "riley.chen@brightwaterhome.example", role: "Agent" },
];

const INVITES = [
  { email: "dana.whitfield@brightwaterhome.example", role: "Editor (pending)" },
  { email: "luis.garza@brightwaterhome.example", role: "Agent (pending)" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

/* The table surface here does not clip, so the open menu can hang over the rows below it. */
const SURFACE = "rounded-[12px] border border-zinc-200 bg-white";
const TH_FIRST = "first:rounded-tl-[11px] last:rounded-tr-[11px]";

const MENU_SHADOW = "shadow-[0_10px_30px_-8px_rgba(0,0,0,0.14),0_2px_6px_rgba(0,0,0,0.04)]";

/** The role list under the invite form's Role field, as the app's select draws it. */
function RoleList() {
  const roles = ["Admin", "Editor", "Viewer", "Agent (masked)"];
  return (
    <div className={`absolute left-0 top-full z-20 mt-1 w-[152px] whitespace-nowrap rounded-[10px] border border-zinc-200 bg-white p-1 ${MENU_SHADOW}`}>
      {roles.map((r) => (
        <div key={r} className={`relative flex items-center rounded-[6px] py-1 pl-2.5 pr-8 text-[13px] text-zinc-900 ${r === "Editor" ? "bg-zinc-100" : ""}`}>
          {r}
          {r === "Editor" ? <MIcon name="check" size={16} className="absolute right-2 text-zinc-500" /> : null}
        </div>
      ))}
    </div>
  );
}

export function TeamMembersScreen() {
  return (
    <AppShell active="Team" title="Team">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">
        <PageHeader title="Team" description="Invite members and manage roles for this project." />

        {/* Invite */}
        <div className="rounded-[12px] border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="px-5 pb-4 pt-5 text-sm font-semibold leading-none text-[#111111]">Invite member</div>
          <div className="flex items-end gap-3 px-5 pb-5">
            <div className="flex flex-1 flex-col gap-1.5">
              <span className="text-sm font-medium leading-none text-[#18181b]">Email</span>
              <InputBox placeholder>colleague@example.com</InputBox>
            </div>
            <div className="flex w-36 flex-col gap-1.5">
              <span className="text-sm font-medium leading-none text-[#18181b]">Role</span>
              <div className="relative">
                <SelectField className="justify-between">Editor</SelectField>
                <RoleList />
              </div>
            </div>
            <Btn variant="primary">
              <MIcon name="plus" size={16} />
              Invite
            </Btn>
          </div>
        </div>

        {/* Members */}
        <section className="flex flex-col gap-3">
          <div className="text-sm font-semibold text-[#111111]">Members</div>
          <div className={SURFACE}>
            <table className={sheet.table}>
              <colgroup>
                <col />
                <col style={{ width: 140 }} />
                <col style={{ width: 56 }} />
              </colgroup>
              <thead className={sheet.thead}>
                <tr>
                  <th className={`${sheet.th} ${TH_FIRST}`}>Members</th>
                  <th className={`${sheet.th} ${TH_FIRST}`}>Role</th>
                  <th className={`${sheet.th} ${TH_FIRST}`} />
                </tr>
              </thead>
              <tbody className={sheet.tbody}>
                {MEMBERS.map((m) => (
                  <tr key={m.email}>
                    <td className={sheet.td}>
                      <div className="flex items-center gap-3">
                        <Avatar name={m.name} size={32} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-zinc-900">{m.name}</p>
                          <p className="truncate text-xs text-zinc-500">{m.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className={sheet.td}>
                      <Badge variant="secondary" className="!text-xs">
                        {m.role}
                      </Badge>
                    </td>
                    <td className={sheet.td}>
                      {m.role !== "Owner" ? (
                        <div className="flex items-center justify-end">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-zinc-500">
                            <MIcon name="dots" size={16} />
                          </span>
                        </div>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pending invites */}
        <section className="flex flex-col gap-3">
          <div className="text-sm font-semibold text-[#111111]">Pending invites</div>
          <div className={SURFACE}>
            <table className={sheet.table}>
              <colgroup>
                <col />
                <col style={{ width: 180 }} />
                <col style={{ width: 240 }} />
              </colgroup>
              <thead className={sheet.thead}>
                <tr>
                  <th className={`${sheet.th} ${TH_FIRST}`}>Email</th>
                  <th className={`${sheet.th} ${TH_FIRST}`}>Role</th>
                  <th className={`${sheet.th} ${TH_FIRST}`} />
                </tr>
              </thead>
              <tbody className={sheet.tbody}>
                {INVITES.map((inv) => (
                  <tr key={inv.email}>
                    <td className={sheet.td}>
                      <span className="block truncate font-medium text-zinc-900">{inv.email}</span>
                    </td>
                    <td className={sheet.td}>
                      <Badge variant="secondary" className="!text-xs">
                        {inv.role}
                      </Badge>
                    </td>
                    <td className={sheet.td}>
                      <div className="flex items-center justify-end gap-2">
                        <SmallBtn>
                          <MIcon name="send" size={14} />
                          Invite again
                        </SmallBtn>
                        <SmallBtn className="!text-red-600">Revoke</SmallBtn>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
