import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const problemCards = [
  {
    emoji: "😱",
    title: "Account Suddenly Frozen",
    description:
      "Woke up to find your Stripe, PayPal, or Amazon account frozen with no explanation. Your business at a standstill.",
    badgeText: "Critical Issue",
    badgeIcon: "/icon.svg",
    badgeBg: "bg-[#fb2c3633]",
  },
  {
    emoji: "💸",
    title: "Thousands in Limbo",
    description:
      "Your hard-earned money held hostage with vague 'security reviews' that never end. Bills piling up.",
    badgeText: "Urgent Action Needed",
    badgeIcon: "/icon-9.svg",
    badgeBg: "bg-[#3f1618]",
  },
  {
    emoji: "🔄",
    title: "Support Dead Ends",
    description:
      "Generic responses, endless loops, and zero actual progress. Customer support that doesn't support.",
    badgeText: "Time is Money",
    badgeIcon: "/icon.svg",
    badgeBg: "bg-[#3f1618]",
  },
];

export const StatisticsSection = (): JSX.Element => {
  return (
    <section className="flex z-[4] w-full self-center relative mt-[160.1px] flex-col items-start gap-16 px-4">
      <div className="flex flex-col items-start gap-[18px] relative self-stretch w-full">
        <div className="relative self-stretch w-full flex justify-center">
          <h2 className="[background:radial-gradient(50%_50%_at_2%_31%,rgba(227,147,36,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-semibold text-transparent text-[64px] text-center tracking-[0] leading-[46px] whitespace-nowrap">
            Sound Familiar?
          </h2>
        </div>

        <div className="relative self-stretch w-full flex justify-center">
          <p className="[font-family:'Inter',Helvetica] font-normal text-[#d8d7d7] text-lg text-center tracking-[0] leading-6 whitespace-nowrap">
            You&#39;re not alone. This happens to thousands every day.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative self-stretch w-full">
        {problemCards.map((card, index) => (
          <Card
            key={index}
            className="relative bg-[#0f0f0f] rounded-3xl overflow-hidden border border-solid border-[#3141574c]"
          >
            <CardContent className="p-[33px] flex flex-col gap-6">
              <div className="absolute top-[-84px] left-[calc(50.00%_-_651px)] w-[945px] h-[58px] bg-[#ff1a1f] rounded-[472.5px/29px] rotate-[6.00deg] blur-[32px]" />
              <div className="absolute top-[326px] left-[calc(50.00%_-_651px)] w-[945px] h-[58px] bg-[#ff3539] rounded-[472.5px/29px] rotate-[11.92deg] blur-[32px]" />
              <div className="absolute top-[-84px] left-[calc(50.00%_-_651px)] w-[945px] h-[58px] bg-[#ffc5c6] rounded-[472.5px/29px] rotate-[6.00deg] blur-md" />
              <div className="absolute top-[306px] left-[calc(50.00%_-_261px)] w-[945px] h-[58px] bg-[#ff3539] rounded-[472.5px/29px] rotate-[156.57deg] blur-[32px]" />

              <div className="w-[60px] h-[60px] [font-family:'Arial-Regular',Helvetica] font-normal text-neutral-950 text-6xl tracking-[0] leading-[60px]">
                {card.emoji}
              </div>

              <h3 className="[background:radial-gradient(50%_50%_at_76%_67%,rgba(255,54,58,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-bold text-transparent text-[23px] tracking-[0] leading-[27px]">
                {card.title}
              </h3>

              <p className="[font-family:'Inter',Helvetica] font-normal text-[#d8d7d7] text-sm tracking-[0] leading-[22.8px]">
                {card.description}
              </p>

              <Badge
                className={`${card.badgeBg} rounded-lg w-fit px-3 py-2 flex items-center gap-2 hover:${card.badgeBg}`}
              >
                <img className="w-4 h-4" alt="Icon" src={card.badgeIcon} />
                <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#ff6467] text-sm tracking-[0] leading-5">
                  {card.badgeText}
                </span>
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="relative self-stretch w-full bg-[#0f0f0f] rounded-3xl overflow-hidden border border-solid border-[#3141574c]">
        <CardContent className="flex flex-col items-center gap-8 py-[65px] px-[65px]">
          <div className="absolute top-[321px] left-[calc(50.00%_-_185px)] w-[1001px] h-[58px] bg-[#ffb650] rounded-[500.47px/29px] rotate-[-6.16deg] blur-[32px]" />
          <div className="absolute top-[-67px] left-[-240px] w-[1001px] h-[58px] bg-[#ffb650] rounded-[500.47px/29px] rotate-[-6.16deg] blur-[32px]" />

          <div className="flex flex-col items-center gap-[9px] relative w-full">
            <h2 className="[background:radial-gradient(50%_50%_at_2%_31%,rgba(227,147,36,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-semibold text-transparent text-[38px] text-center tracking-[0] leading-[42px]">
              Every Day Your Funds Are
              <br />
              Frozen Costs You Money
            </h2>

            <p className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#cad5e2] text-lg text-center tracking-[0] leading-7">
              Lost revenue. Missed opportunities. Mounting stress.
              <br />
              Let&#39;s end this TODAY.
            </p>
          </div>

          <Button className="relative px-6 py-3 rounded-[10px] overflow-hidden shadow-[0px_4px_14px_#00000040] [background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)] hover:[background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)]">
            <div className="absolute -top-3 left-[-29px] w-[17px] h-[78px] bg-white rotate-[11.94deg] blur-[32px]" />
            <span className="relative [font-family:'Inter',Helvetica] font-bold text-[#030228] text-[17px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
              Get your Money Back
            </span>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
};
