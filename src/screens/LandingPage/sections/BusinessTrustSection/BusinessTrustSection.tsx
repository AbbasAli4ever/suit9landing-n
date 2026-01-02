import { CheckIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const features = [
  {
    title: "Zero Upfront Costs",
    description: "No retainer fees or hidden charges",
  },
  {
    title: "Success-Based Fee",
    description: "We only charge when funds are released",
  },
  {
    title: "Transparent Pricing",
    description: "No surprises, clear terms",
  },
  {
    title: "95% Success Rate",
    description: "Backed by legal expertise",
  },
];

export const BusinessTrustSection = (): JSX.Element => {
  return (
    <section className="z-[8] w-full max-w-[1110px] self-center relative mt-[53px]">
      <Card className="bg-[#0f0f0f] rounded-3xl overflow-hidden border border-solid border-[#3141574c]">
        <CardContent className="flex flex-col items-center gap-8 px-[65px] py-[83px] relative">
          <div className="flex flex-col items-center gap-10 relative w-full max-w-[949px]">
            <div className="flex flex-col items-center gap-2 relative w-full">
              <h2 className="bg-[linear-gradient(133deg,rgba(255,255,255,1)_0%,rgba(0,212,146,1)_9%,rgba(236,183,109,1)_60%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-semibold text-transparent text-[44px] text-center tracking-[0] leading-[42px]">
                Our No-Risk Guarantee
              </h2>

              <p className="[font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-lg text-center tracking-[0] leading-7">
                We Don't Get Paid Unless You Get Your Money Back
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-[607px] mt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckIcon className="w-5 h-5 text-[#00d492]" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="[font-family:'Inter',Helvetica] font-semibold text-white text-base tracking-[0] leading-6">
                      {feature.title}
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-sm tracking-[0] leading-5">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button className="relative inline-flex items-center justify-center gap-[9.39px] px-6 py-3 rounded-[10px] overflow-hidden shadow-[0px_4px_14px_#00000040] [background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)] hover:[background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)]">
            <div className="absolute -top-3 left-[-29px] w-[17px] h-[78px] bg-white rotate-[11.94deg] blur-[32px]" />
            <span className="relative [font-family:'Inter',Helvetica] font-bold text-[#030228] text-[17px] text-center tracking-[0] leading-[24.4px]">
              Get your Money Back
            </span>
          </Button>

          <div className="absolute top-[421px] left-[calc(50.00%_-_185px)] w-[1001px] h-[58px] bg-[#00d492] rounded-[500.47px/29px] rotate-[-6.16deg] blur-[32px] pointer-events-none" />
          <div className="absolute top-[-67px] left-[-240px] w-[1001px] h-[58px] bg-[#00d492] rounded-[500.47px/29px] rotate-[-6.16deg] blur-[32px] pointer-events-none" />
        </CardContent>
      </Card>
    </section>
  );
};
