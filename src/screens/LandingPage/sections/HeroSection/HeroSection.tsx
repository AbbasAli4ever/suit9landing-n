import { Card, CardContent } from "../../../../components/ui/card";

const statsData = [
  {
    value: "$147M+",
    label: "Funds Recovered",
  },
  {
    value: "95%",
    label: "Success Rate",
  },
  {
    value: "300+",
    label: "Happy Clients",
  },
  {
    value: "14-30",
    label: "Days Average",
  },
];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="relative w-full flex justify-center mt-[91px]">
      <Card className="relative z-[3] w-full max-w-[989.14px] bg-[#0f0f0f] rounded-[15.79px] border border-[#ffffff0d] overflow-hidden">
        <CardContent className="flex items-center justify-center pt-[32.11px] pb-8 px-11">
          <div className="flex items-center justify-between w-full max-w-[901.14px] gap-8">
            {statsData.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-[6.32px]"
              >
                <div className="relative w-full h-[37.89px]">
                  <div className="absolute top-[-3px] left-0 [font-family:'Inter',Helvetica] font-bold text-[#e29323] text-4xl text-center tracking-[0] leading-[37.9px] whitespace-nowrap">
                    {stat.value}
                  </div>
                </div>
                <div className="flex h-[31.58px] items-start">
                  <div className="relative w-fit mt-[-1.58px] [font-family:'Inter',Helvetica] font-normal text-[#d8d7d7f0] text-lg text-center tracking-[0] leading-[31.6px] whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>

        <div className="absolute top-32 left-[calc(50.00%_-_943px)] w-[945px] h-[58px] bg-[#ffb650] rounded-[472.5px/29px] rotate-[11.92deg] blur-[32px]" />
        <div className="absolute top-32 left-[calc(50.00%_-_943px)] w-[945px] h-[58px] bg-[#ffb650] rounded-[472.5px/29px] rotate-[11.92deg] blur-[32px]" />
        <div className="absolute top-[173px] left-[calc(50.00%_+_182px)] w-[945px] h-[58px] bg-[#ffb855] rounded-[472.5px/29px] rotate-[50.25deg] blur-[32px]" />
      </Card>
    </section>
  );
};
