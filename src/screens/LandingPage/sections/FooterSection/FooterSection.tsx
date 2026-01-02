import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

const features = [
  { text: "No upfront fees" },
  { text: "24-hour response" },
  { text: "95% success rate" },
  { text: "300+ happy clients" },
];

const quickLinks = [
  { text: "Main Website" },
  { text: "Our Results" },
  { text: "About Us" },
  { text: "How It Works" },
];

const contactItems = [
  { icon: "/icon-3.svg", text: "WhatsApp Support" },
  { icon: "/icon-4.svg", text: "Email Us" },
  { icon: "/icon-18.svg", text: "24/7 Support Available" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative z-[2] w-full self-center mt-[23px] bg-[#02011d] overflow-hidden py-[42px] px-4">
      <div className="absolute left-[calc(50.00%_-_1390px)] bottom-[-275px] w-[2778px] h-[279px] bg-[#ff9400] rounded-[1389px/139.5px] blur-[27px]" />

      <div className="absolute top-[-674px] left-[-181px] w-[1900px] h-[713px] bg-[#00d492] rounded-[950px/356.5px] blur-[267px]" />

      <div className="absolute top-[-674px] left-[275px] w-[988px] h-[713px] bg-[#9effe0] rounded-[494px/356.5px] blur-[267px]" />

      <div className="absolute top-[-674px] left-[490px] w-[558px] h-[713px] bg-[#9effe0] rounded-[279px/356.5px] blur-[152px]" />

      <div className="relative max-w-[1108px] mx-auto">
        <Card className="bg-[#ffffff0d] rounded-[20px] border-none shadow-[inset_0px_1px_14px_#ffffff] backdrop-blur-[5px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(5px)_brightness(100%)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[20px] before:[background:linear-gradient(337deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.3)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
          <CardContent className="flex flex-col items-center gap-[93px] px-[190px] py-[42px]">
            <div className="inline-flex flex-col items-center gap-10 w-full">
              <div className="flex flex-col items-center gap-6 w-full">
                <div className="inline-flex items-center justify-center gap-[9.39px] pl-2 pr-4 py-[6.39px] rounded-[56.32px] bg-[linear-gradient(90deg,rgba(0,212,146,1)_0%,rgba(2,158,110,1)_100%)]">
                  <div className="relative w-10 h-10 bg-[#ffffff4a] rounded-[30px] overflow-hidden">
                    <img
                      className="absolute top-1 left-1 w-[31px] h-[31px]"
                      alt="Rectangle"
                      src="/rectangle-6-1.png"
                    />
                  </div>

                  <div className="[font-family:'Inter',Helvetica] font-bold text-white text-[15px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
                    Limited Slots Available This Month
                  </div>
                </div>

                <div className="inline-flex flex-col items-center gap-4">
                  <div className="w-[731px]">
                    <h2 className="[background:radial-gradient(50%_50%_at_52%_11%,rgba(0,212,146,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-bold text-transparent text-[64px] text-center tracking-[0] leading-[72px]">
                      Your Frozen Funds <br />
                      Won't Free Themselves
                    </h2>
                  </div>

                  <p className="[font-family:'Inter',Helvetica] font-medium text-[#d8d7d7] text-lg text-center tracking-[0] leading-6">
                    Stop waiting. Stop hoping. Let our expert legal team fight
                    for
                    <br />
                    your money while you focus on your business.
                  </p>
                </div>
              </div>

              <div className="inline-flex flex-col items-center gap-4">
                <Button className="px-6 py-3 rounded-[10px] overflow-hidden shadow-[0px_4px_14px_#00000040] [background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)] hover:[background:radial-gradient(50%_50%_at_29%_120%,rgba(175,111,21,1)_0%,rgba(255,182,81,1)_100%)] relative">
                  <div className="absolute -top-3 left-[-29px] w-[17px] h-[78px] bg-white rotate-[11.94deg] blur-[32px]" />
                  <span className="relative [font-family:'Inter',Helvetica] font-bold text-[#030228] text-[17px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
                    Get your Money Back
                  </span>
                </Button>

                <div className="inline-flex items-start justify-center gap-2">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      {index > 0 && (
                        <Separator
                          orientation="vertical"
                          className="h-4 bg-[#00bc7d] rounded-[30px]"
                        />
                      )}
                      <div className="[font-family:'Inter',Helvetica] font-medium text-[#00d492] text-sm text-center tracking-[0] leading-4 whitespace-nowrap">
                        {feature.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col items-start gap-12 mt-[200px]">
          <div className="grid grid-cols-3 gap-[48px] w-full">
            <div className="flex flex-col">
              <img
                className="w-[152px] h-10 object-cover"
                alt="Logo"
                src="/logo-1.png"
              />

              <p className="mt-8 [font-family:'Arial-Regular',Helvetica] font-normal text-[#90a1b8] text-sm tracking-[0] leading-[22.8px]">
                Expert payment recovery services helping businesses worldwide
                recover frozen funds from major payment processors. No recovery,
                no fee.
              </p>

              <img
                className="w-full h-10 mt-6"
                alt="Container"
                src="/container-6.svg"
              />
            </div>

            <div className="flex flex-col gap-6">
              <h3 className="[font-family:'Arial-Regular',Helvetica] font-normal text-white text-lg tracking-[0] leading-[27px]">
                Quick Links
              </h3>

              <nav className="flex flex-col gap-4">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#90a1b8] text-sm tracking-[0] leading-5 hover:text-white transition-colors"
                  >
                    {link.text}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-6">
              <h3 className="[font-family:'Arial-Regular',Helvetica] font-normal text-white text-lg tracking-[0] leading-[27px]">
                Contact
              </h3>

              <div className="flex flex-col gap-4">
                {contactItems.map((item, index) => (
                  <a
                    key={index}
                    href="#"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <img className="w-4 h-4" alt="Icon" src={item.icon} />
                    <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#90a1b8] text-sm tracking-[0] leading-5">
                      {item.text}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between w-full pt-6 border-t border-[#1c283c]">
            <p className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#61738d] text-sm tracking-[0] leading-5">
              © 2025 Suitsnine. All rights reserved. Professional payment
              recovery services.
            </p>

            <div className="flex items-center gap-6">
              <a
                href="#"
                className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#61738d] text-sm tracking-[0] leading-5 hover:text-white transition-colors"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#61738d] text-sm tracking-[0] leading-5 hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
