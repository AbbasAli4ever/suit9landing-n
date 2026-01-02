import { StarIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const guaranteeCards = [
  {
    badge: "Money-Back Guarantee",
    title: "Risk-Free Trial",
    description:
      "Try our service for 30 days. If you're not satisfied, get a full refund—no questions asked.",
    rating: 5,
    reviews: "2,000+ reviews",
    bgImage: "/inner-1.svg",
    position: "top-0 left-0",
  },
  {
    badge: "24/7 Support",
    title: "Always Here for You",
    description:
      "Our dedicated support team is available around the clock to help you succeed.",
    rating: 5,
    reviews: "1,500+ reviews",
    bgImage: "/inner.svg",
    position: "top-[58px] left-[378px]",
  },
  {
    badge: "Satisfaction Guaranteed",
    title: "Quality Assured",
    description:
      "We stand behind our work. Your satisfaction is our top priority, guaranteed.",
    rating: 5,
    reviews: "1,800+ reviews",
    bgImage: "/inner-2.svg",
    position: "top-0 left-[754px]",
  },
];

export const GuaranteeSection = (): JSX.Element => {
  return (
    <section className="flex z-[7] ml-px w-full max-w-[1111px] self-center relative mt-40 flex-col items-center gap-[108px] px-4">
      <div className="absolute top-[350px] left-1/2 -translate-x-1/2 w-[666px] h-[666px] rounded-[333px] blur-[297px] bg-[linear-gradient(190deg,rgba(11,15,255,1)_0%,rgba(173,70,255,1)_44%,rgba(255,255,255,1)_100%),linear-gradient(0deg,rgba(217,217,217,1)_0%,rgba(217,217,217,1)_100%)]" />

      <header className="inline-flex flex-col items-center justify-center gap-[18px] relative flex-[0_0_auto] z-10">
        <h2 className="relative w-full max-w-[1013px] mt-[-1.00px] [background:radial-gradient(50%_50%_at_71%_10%,rgba(0,212,146,1)_0%,rgba(236,183,109,1)_44%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-semibold text-transparent text-4xl md:text-5xl lg:text-[64px] text-center tracking-[0] leading-tight lg:leading-[56px]">
          Trusted by 300+
          <br />
          Businesses
        </h2>

        <p className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-lg text-center tracking-[0] leading-6 whitespace-nowrap">
          Real Results. Real Relief.
        </p>
      </header>

      <div className="relative w-full max-w-[1111px] min-h-[868px] z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 relative">
          {guaranteeCards.map((card, index) => (
            <div
              key={index}
              className={`${index === 1 ? "md:mt-[58px]" : ""} ${index === 0 ? "md:col-start-1" : ""} ${index === 2 ? "md:col-start-3" : ""}`}
            >
              <Card
                className="w-full md:w-[357px] h-auto md:h-[800px] border-0 overflow-hidden"
                style={{
                  backgroundImage: `url(${card.bgImage})`,
                  backgroundSize: '100% 100%'
                }}
              >
                <CardContent className="p-8 flex flex-col gap-6 h-full">
                  <Badge
                    variant="secondary"
                    className="w-fit bg-white/10 text-white border-white/20 hover:bg-white/20"
                  >
                    {card.badge}
                  </Badge>

                  <div className="flex flex-col gap-4 flex-1">
                    <h3 className="text-2xl font-semibold text-white [font-family:'Inter',Helvetica]">
                      {card.title}
                    </h3>

                    <p className="text-[#cad5e2] [font-family:'Inter',Helvetica] font-normal text-base leading-6">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 mt-auto">
                    <div className="flex items-center gap-1">
                      {[...Array(card.rating)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#cad5e2] [font-family:'Inter',Helvetica]">
                      {card.reviews}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
