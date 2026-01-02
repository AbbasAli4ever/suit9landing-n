import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const statsCards = [
  {
    icon: "/container.svg",
    label: "PROVEN",
    labelColor: "text-[#00d492]",
    stat: "95%",
    statColor: "text-[#00d492]",
    title: "Success Rate",
    description: "We win 95 out of 100 cases",
    bgGradient: "bg-[#ffb650]",
    rectangles: ["/rectangle-4.svg", "/rectangle-5-1.svg"],
  },
  {
    icon: "/container-5.svg",
    label: "RECOVERED",
    labelColor: "text-[#c27aff]",
    stat: "$147M+",
    statColor: "text-[#c27aff]",
    title: "Total Recovered",
    description: "Funds released for clients",
    bgGradient: "bg-[#ffb650]",
    rectangles: ["/rectangle-4-2.svg", "/rectangle-5.svg"],
  },
  {
    icon: "/container-4.svg",
    label: "FAST",
    labelColor: "text-[#0b0fff]",
    stat: "14-30",
    statColor: "text-[#0b0fff]",
    title: "Days Average",
    description: "Typical resolution time",
    bgGradient: "bg-[#ffb650]",
    rectangles: ["/rectangle-4-1.svg", "/rectangle-5-2.svg"],
  },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#030128] overflow-hidden">
      <div className="absolute left-[calc(50.00%_-_804px)] bottom-[-657px] w-[1606px] h-[841px] bg-[#e29323] rounded-[803px/420.57px] blur-[262px]">
        <div className="absolute top-24 left-[calc(50.00%_-_620px)] w-[1239px] h-[649px] bg-[#ffb247] rounded-[619.7px/324.74px] blur-[107px]" />
        <div className="absolute top-[217px] left-[calc(50.00%_-_388px)] w-[776px] h-[408px] bg-[#ffc678] rounded-[388.01px/203.77px] blur-[147px]" />
      </div>

      <div className="absolute top-[-674px] left-[-181px] w-[1900px] h-[682px] bg-[#2922e8] rounded-[950px/341px] blur-[267px]" />

      <div className="relative z-10 flex flex-col items-center gap-[93px] px-4 py-20 max-w-[900px] mx-auto">
        <div className="flex flex-col items-center gap-16 w-full">
          <div className="flex flex-col items-center gap-6 w-full">
            <Badge className="inline-flex items-center justify-center gap-[9.39px] pl-2 pr-4 py-[6.39px] rounded-[56.32px] bg-[linear-gradient(90deg,rgba(215,45,45,1)_0%,rgba(205,6,6,1)_100%)] hover:bg-[linear-gradient(90deg,rgba(215,45,45,1)_0%,rgba(205,6,6,1)_100%)] border-0">
              <div className="relative w-10 h-10 bg-[#ffffff4a] rounded-[30px] overflow-hidden flex items-center justify-center">
                <img
                  className="w-7 h-7 object-cover"
                  alt="Rectangle"
                  src="/rectangle-6.png"
                />
              </div>
              <span className="[font-family:'Inter',Helvetica] font-bold text-white text-[15px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
                Money Stuck with Payment Processors?
              </span>
            </Badge>

            <div className="flex flex-col items-center gap-4">
              <div className="relative w-full max-w-[853px]">
                <h1 className="[font-family:'Inter',Helvetica] font-bold text-[94px] text-center tracking-[0] leading-[94px]">
                  <span className="text-white leading-[95px]">
                    Release Your{" "}
                  </span>
                  <span
                    className="bg-[radial-gradient(50%_50%_at_42%_77%,rgba(227,36,36,1)_0%,rgba(255,255,255,1)_100%)] bg-clip-text text-transparent [font-family:'Inter',Helvetica] font-bold text-[94px] text-center tracking-[0] leading-[113px] whitespace-nowrap"
                    style={{ WebkitTextFillColor: "transparent" }}
                  >
                    Frozen Funds
                  </span>
                  <span className="text-white leading-[95px]"> Fast</span>
                </h1>
              </div>

              <p className="[font-family:'Inter',Helvetica] font-medium text-[#d8d7d7] text-2xl text-center tracking-[0] leading-9">
                We get it back, guaranteed, or you pay nothing. Our legal team
                has
                <br />
                released over $147M from Stripe, PayPal, Amazon &amp; more.
              </p>
            </div>
          </div>

          <div className="inline-flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-4">
              <Button className="relative inline-flex items-center justify-center gap-[9.39px] px-6 py-3 rounded-[10px] overflow-hidden shadow-[0px_4px_14px_#00000040] [background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)] hover:[background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)] border-0 h-auto">
                <div className="absolute -top-3 left-[-29px] w-[17px] h-[78px] bg-white rotate-[11.94deg] blur-[32px]" />
                <span className="relative [font-family:'Inter',Helvetica] font-bold text-[#030228] text-[17px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
                  Get your Money Back
                </span>
              </Button>

              <Button className="inline-flex items-center justify-center gap-[9.39px] px-6 py-3 rounded-[10px] shadow-[0px_4px_14px_#00000040] bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%)] hover:bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%)] border-0 h-auto">
                <span className="[font-family:'Inter',Helvetica] font-bold text-[#e29323] text-[17px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
                  See How It Works
                </span>
              </Button>
            </div>

            <div className="inline-flex items-start justify-center gap-2">
              <span className="[font-family:'Inter',Helvetica] font-medium text-[#00d492] text-sm text-center tracking-[0] leading-4 whitespace-nowrap">
                No Recovery = No Fee
              </span>
              <div className="w-px h-4 bg-[#00bc7d] rounded-[30px]" />
              <span className="[font-family:'Inter',Helvetica] font-medium text-[#00d492] text-sm text-center tracking-[0] leading-[15px] whitespace-nowrap">
                100% Risk-Free Guarantee
              </span>
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-[13px] flex-wrap justify-center">
          {statsCards.map((card, index) => (
            <Card
              key={index}
              className="relative w-[243px] h-[167.85px] bg-[#040404] rounded-[13.36px] overflow-hidden border-[0.84px] border-solid border-[#ffffff30]"
            >
              <CardContent className="relative w-full h-full p-0">
                <div
                  className={`absolute top-[157px] left-[-5px] w-[227px] h-[197px] ${card.bgGradient} rotate-[11.98deg] blur-[47px]`}
                />

                {card.rectangles.map((rect, rectIndex) => (
                  <img
                    key={rectIndex}
                    className="absolute top-[-215px] left-[-5px] w-[232px] h-[255px]"
                    alt="Rectangle"
                    src={rect}
                  />
                ))}

                <div className="flex w-[205px] h-10 items-center justify-between absolute top-5 left-7">
                  <img
                    className="w-[40.08px] h-[40.08px]"
                    alt="Container"
                    src={card.icon}
                  />
                  <div
                    className={`[font-family:'Inter',Helvetica] font-semibold ${card.labelColor} text-[11.7px] tracking-[0.58px] leading-[16.7px] whitespace-nowrap`}
                  >
                    {card.label}
                  </div>
                </div>

                <div className="absolute top-[88px] left-7">
                  <div
                    className={`[font-family:'Inter',Helvetica] font-bold ${card.statColor} text-[18.4px] tracking-[0] leading-[20.0px] whitespace-nowrap`}
                  >
                    {card.stat}
                  </div>
                </div>

                <div className="absolute top-[114px] left-7">
                  <div className="[font-family:'Inter',Helvetica] font-semibold text-white text-[15px] tracking-[0] leading-[22.5px] whitespace-nowrap">
                    {card.title}
                  </div>
                </div>

                <div className="absolute top-[138px] left-7 w-[199px]">
                  <div className="[font-family:'Inter',Helvetica] font-normal text-white text-[13px] tracking-[0] leading-[16.7px]">
                    {card.description}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
