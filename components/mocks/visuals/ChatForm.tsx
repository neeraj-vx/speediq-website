import { MIcon } from "../icons";
import { VCard } from "./vkit";

/* Forms: an AI chat form, the conversation a visitor sees instead of fields. The assistant asks, the
   visitor answers, and open times appear as buttons to book. Just the chat, no page around it. */

function Bubble({ me, children }: { me?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[82%] rounded-[18px] px-4 py-2.5 text-[14.5px] leading-[1.45] ${me ? "rounded-br-[6px] bg-[#0526d9] text-white" : "rounded-bl-[6px] bg-[#f4f5f7] text-[#18181b]"}`}
      >
        {children}
      </div>
    </div>
  );
}

export function ChatForm() {
  return (
    <div className="absolute inset-0">
      <VCard style={{ left: 0, top: 0, width: 440, height: 520 }} radius={26}>
        <div className="flex items-center gap-3 px-6 pt-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef3fd] text-[#0526d9]">
            <MIcon name="sparkle" size={20} />
          </span>
          <div>
            <div className="text-[15.5px] font-semibold text-[#18181b]">Brightwater Home Services</div>
            <div className="text-[12.5px] text-[#71717a]">Ask us anything or book a visit</div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 px-6">
          <Bubble>Hi! Tell me what&apos;s going on and I&apos;ll get a technician booked.</Bubble>
          <Bubble me>My AC stopped cooling this morning</Bubble>
          <Bubble>Sorry to hear that. When would suit you?</Bubble>
          <div className="flex flex-wrap gap-2 pl-1">
            {["Today 2:00 PM", "Today 4:00 PM", "Thu 9:00 AM"].map((t) => (
              <span key={t} className="rounded-full bg-[#eef3fd] px-3.5 py-2 text-[13.5px] font-semibold text-[#0526d9]">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-6 bottom-6 flex h-[48px] items-center gap-3 rounded-full bg-[#f4f5f7] pl-5 pr-1.5">
          <span className="flex-1 text-[14px] text-[#a1a1aa]">Type your answer…</span>
          <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#0526d9] text-white">
            <MIcon name="send" size={16} />
          </span>
        </div>
      </VCard>
    </div>
  );
}
