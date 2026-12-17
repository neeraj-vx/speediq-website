"use client";

import { usePathname } from "next/navigation";

import { ChannelIcon } from "@/components/channels/channel-icon";
import { docsByGroup } from "@/components/landing/docs/nav";

/** Left-hand docs navigation. Highlights the active article via the pathname. */
export function DocsSidebar() {
  const pathname = usePathname();
  const groups = docsByGroup();

  return (
    <nav className="flex flex-col gap-7">
      {groups.map(({ group, items }) => (
        <div key={group}>
          <div className="mb-2 px-3 text-[13px] font-medium text-muted">{group}</div>
          <ul className="flex flex-col gap-0.5">
            {items.map((item) => {
              const href = `/docs/${item.slug}`;
              const active = pathname === href;
              return (
                <li key={item.slug}>
                  <a
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded-[9px] px-3.5 py-2 text-[14px] transition-colors ${
                      active
                        ? "bg-[#eef0f3] font-medium text-ink"
                        : "text-body hover:bg-[#f3f4f6] hover:text-ink"
                    }`}
                  >
                    {item.channels?.map((c) => <ChannelIcon key={c} channel={c} className="size-4 shrink-0" />)}
                    {item.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
