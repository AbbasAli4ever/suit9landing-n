import { CheckIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const steps = [
  {
    icon: "/container-1.svg",
    title: "Free Assessment",
    titleColor: "text-[#ad46ff]",
    description:
      "Tell us about your frozen funds. We analyze your case and determine the best recovery strategy within 24 hours.",
    features: ["No upfront fees", "100% confidential", "24-hour response"],
    glowColor: "bg-[#ad46ff]",
    number: "1",
  },
  {
    icon: "/container-2.svg",
    title: "We Fight For You",
    titleColor: "text-[#6146ff]",
    description:
      "Our legal team engages with the payment processor, files official notices, and handles all communications on your behalf.",
    features: ["Legal expertise", "Direct escalation", "Full transparency"],
    glowColor: "bg-[#6146ff]",
    number: "2",
  },
  {
    icon: "/container-3.svg",
    title: "Funds Released",
    titleColor: "text-[#00d492]",
    description:
      "Most cases resolve within 14-30 days. You get your money back. Only then do we get paid.",
    features: ["Average 14-30 days", "No recovery, no fee", "95% success rate"],
    glowColor: "bg-[#00d492]",
    number: "3",
  },
];

export const TestimonialSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-16 mt-[160.8px] px-4">
      <header className="flex flex-col items-center justify-center gap-[18px]">
        <h2 className="max-w-[1013px] [background:radial-gradient(50%_50%_at_2%_31%,rgba(227,147,36,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-semibold text-[64px] text-center tracking-[0] leading-[56px]">
          Simple 3-Step
          <br />
          Recovery Process
        </h2>

        <p className="[font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-lg text-center tracking-[0] leading-6">
          We handle everything. You get your money back.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-[1280px]">
        {steps.map((step, index) => (
          <Card
            key={index}
            className="relative bg-[#0f0f0f] rounded-2xl overflow-hidden border border-solid border-[#31415766] h-[445px]"
          >
            <CardContent className="p-8 h-full flex flex-col">
              <img
                className="w-16 h-16 mb-6"
                alt={`${step.title} icon`}
                src={step.icon}
              />

              <h3
                className={`${step.titleColor} [font-family:'Inter',Helvetica] font-bold text-[23px] tracking-[0] leading-[27px] mb-4`}
              >
                {step.title}
              </h3>

              <p className="[font-family:'Inter',Helvetica] font-normal text-[#d8d7d7] text-sm tracking-[0] leading-[22.8px] mb-6">
                {step.description}
              </p>

              <div className="flex flex-col gap-3 mt-auto">
                {step.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-[#cad5e2]" />
                    <span className="[font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-sm tracking-[0] leading-5">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className={`absolute top-[441px] left-[calc(50%-197px)] w-[1001px] h-[58px] ${step.glowColor} rounded-[500.47px/29px] rotate-[-6.16deg] blur-[32px]`}
              />

              <div
                className={`absolute top-[-67px] left-[-239px] w-[1001px] h-[58px] ${step.glowColor} rounded-[500.47px/29px] rotate-[-6.16deg] blur-[32px]`}
              />

              <div className="absolute top-[259px] right-8 opacity-40 [font-family:'Bebas_Neue',Helvetica] font-normal text-[#ffffff1a] text-[253px] tracking-[0] leading-[227px] pointer-events-none">
                {step.number}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 w-full max-w-[1280px]">
        <Button className="px-[124px] py-3 rounded-[10px] shadow-[0px_4px_14px_#00000040] [background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)] hover:[background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)] relative overflow-hidden">
          <div className="absolute -top-3 left-[-29px] w-[17px] h-[78px] bg-white rotate-[11.94deg] blur-[32px]" />
          <span className="relative [font-family:'Inter',Helvetica] font-bold text-[#030228] text-[17px] text-center tracking-[0] leading-[24.4px]">
            Get your Money Back
          </span>
        </Button>

        <p className="[font-family:'Inter',Helvetica] font-normal text-[#00d492] text-sm text-center tracking-[0] leading-5">
          Free case assessment • No obligations • 95% success rate
        </p>
      </div>
    </section>
  );
};
