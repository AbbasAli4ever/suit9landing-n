export const ProcessStepsSection = (): JSX.Element => {
  const logoRows = [
    [
      {
        bg: "bg-[#0f0f0f]",
        image: "/image-615-3.png",
        width: "w-[116.4px]",
        height: "h-[32.11px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f66]",
        image: "/image-619-1.png",
        width: "w-[116.4px]",
        height: "h-[26.76px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f]",
        image: "/image-617-1.png",
        width: "w-[116.4px]",
        height: "h-[36.56px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f66]",
        image: "/image-618.png",
        width: "w-[116.4px]",
        height: "h-[23.12px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f]",
        image: "/image-616-1.png",
        width: "w-[116.4px]",
        height: "h-[42.47px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "",
        image: "/image-615-3.png",
        width: "w-[116.4px]",
        height: "h-[32.11px]",
        bgSize: "bg-[100%_100%]",
        extraClass: "mr-[-1.00px]",
      },
    ],
    [
      {
        bg: "bg-[#0f0f0f66]",
        image: "/image-637.png",
        width: "w-[116.4px]",
        height: "h-[34.92px]",
        bgSize: "bg-cover bg-[50%_50%]",
      },
      {
        bg: "bg-[#0f0f0f]",
        image: "/image-615-3.png",
        width: "w-[116.4px]",
        height: "h-[32.11px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f66]",
        image: "/image-636.png",
        width: "w-[116.4px]",
        height: "h-[34.92px]",
        bgSize: "bg-cover bg-[50%_50%]",
      },
      {
        bg: "bg-[#0f0f0f]",
        image: "/image-635.png",
        width: "w-[116.4px]",
        height: "h-[34.92px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f66]",
        image: "/airwallex.png",
        width: "w-[116.4px]",
        height: "h-[34.92px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f]",
        image: "/klarna.png",
        width: "w-[116.4px]",
        height: "h-[34.92px]",
        bgSize: "bg-[100%_100%]",
        extraClass: "mr-[-1.00px]",
      },
    ],
    [
      {
        bg: "bg-[#0f0f0f]",
        image: "/image-635-1.png",
        width: "w-[116.4px]",
        height: "h-[34.92px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-neutral-950",
        image: "/image-616-1.png",
        width: "w-[116.4px]",
        height: "h-[42.47px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f]",
        image: "/klarna-1.png",
        width: "w-[116.4px]",
        height: "h-[34.92px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-neutral-950",
        image: "/image-617-1.png",
        width: "w-[116.4px]",
        height: "h-[36.56px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f]",
        image: "/image-615-3.png",
        width: "w-[116.4px]",
        height: "h-[32.11px]",
        bgSize: "bg-[100%_100%]",
      },
      {
        bg: "bg-[#0f0f0f66]",
        image: "/image-619-1.png",
        width: "w-[116.4px]",
        height: "h-[26.76px]",
        bgSize: "bg-[100%_100%]",
        extraClass: "mr-[-1.00px]",
      },
    ],
  ];

  return (
    <section className="flex z-[6] w-full self-center relative mt-[252.8px] flex-col items-center gap-16">
      <div className="inline-flex flex-col items-center justify-center gap-[18px] relative flex-[0_0_auto]">
        <h2 className="relative w-[1013px] mt-[-1.00px] [background:radial-gradient(50%_50%_at_2%_31%,rgba(227,147,36,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-semibold text-transparent text-[64px] text-center tracking-[0] leading-[56px]">
          We Recover Funds From
          <br />
          All Major Processors
        </h2>

        <p className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-lg text-center tracking-[0] leading-6 whitespace-nowrap">
          If your funds are frozen, we can help release them.
        </p>
      </div>

      <div className="flex flex-col items-start relative self-stretch w-full overflow-hidden">
        <div className="absolute top-[461px] left-5 w-[1169px] h-[814px] bg-[#e29323] rounded-[584.5px/407px] blur-[307px]" />

        {logoRows.map((row, rowIndex) => (
          <div
            key={`row-${rowIndex}`}
            className="flex items-center relative self-stretch w-full flex-[0_0_auto]"
          >
            {row.map((logo, logoIndex) => (
              <div
                key={`logo-${rowIndex}-${logoIndex}`}
                className={`flex w-[240.17px] h-[170.59px] items-center justify-center pl-0 pr-[0.01px] py-0 relative ${logo.bg} border-[0.93px] border-solid border-[#1d1d1d] ${logo.extraClass || ""}`}
              >
                <div
                  className={`relative ${logo.width} ${logo.height} ${logo.bgSize}`}
                  style={{ backgroundImage: `url(${logo.image})` }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
