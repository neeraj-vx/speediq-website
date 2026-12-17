import { Avi, Bubble, MessageBar } from "./phones-kit";
import { Phone, VCard } from "./vkit";

/* SMS broadcast: the text a customer receives, and the send's result as three numbers.
   320 recipients, 314 delivered, 6 failed. */

const RECIPIENTS = 320;
const DELIVERED = 314;
const FAILED = 6;

export function SmsBroadcast() {
  return (
    <div className="absolute inset-0">
      <Phone style={{ left: 28, top: 30 }}>
        {/* header: contact, centred, like a texting app */}
        <div className="absolute inset-x-0 top-[38px] flex flex-col items-center gap-1">
          <Avi name="Brightwater Home" size={34} tone="blue" />
          <div className="text-[12.5px] font-medium text-[#52525b]">Brightwater Home</div>
        </div>

        {/* the text */}
        <div className="absolute inset-x-3 bottom-[70px] top-[100px] flex flex-col justify-center">
          <div className="mb-2.5 text-center text-[12px] text-[#71717a]">Today 8:30 AM</div>
          <Bubble size={15} className="max-w-[92%]">
            Brightwater Home: spring tune-ups are open. Reply YES and we will text you a time. Reply STOP to opt out.
          </Bubble>
        </div>

        <MessageBar placeholder="Text message" />
      </Phone>

      {/* the send's result */}
      <VCard style={{ left: 306, top: 190, width: 306 }} radius={22}>
        <div className="px-5 pb-5 pt-[18px]">
          <div className="text-[15.5px] font-semibold text-[#18181b]">Spring tune-up</div>
          <div className="mt-0.5 text-[13px] text-[#71717a]">Sent today at 8:30 AM</div>

          <div className="mt-5 flex">
            {[
              ["Recipients", RECIPIENTS, "text-[#18181b]"],
              ["Delivered", DELIVERED, "text-[#1d6bd8]"],
              ["Failed", FAILED, "text-[#18181b]"],
            ].map(([label, n, color]) => (
              <div key={String(label)} className="flex-1">
                <div className={`text-[30px] font-semibold leading-none ${color}`}>{n}</div>
                <div className="mt-2 text-[13px] text-[#71717a]">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex h-[10px] gap-[2px]">
            <div className="h-full rounded-full bg-[#1d6bd8]" style={{ width: `${(DELIVERED / RECIPIENTS) * 100}%` }} />
            <div className="h-full flex-1 rounded-full bg-[#a1a1aa]" />
          </div>
        </div>
      </VCard>
    </div>
  );
}
