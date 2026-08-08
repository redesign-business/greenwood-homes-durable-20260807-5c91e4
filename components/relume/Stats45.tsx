import { Card } from "@/components/ui/card";

type ImageProps = {
  src: string;
  alt?: string;
};

type StatsProps = {
  percentage: string;
  title: string;
  description: string;
};

type Props = {
  tagline: string;
  heading: string;
  description: string;
  image: ImageProps;
  stats: StatsProps[];
};

export type Stats45Props = React.ComponentPropsWithoutRef<"section"> & Partial<Props>;

export const Stats45 = (props: Stats45Props) => {
  const { tagline, heading, description, stats, image } = {
    ...Stats45Defaults,
    ...props,
  };
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20">
          <p className="mb-3 font-semibold md:mb-4">{tagline}</p>
          <h1 className="mb-5 text-h2 font-bold md:mb-6">{heading}</h1>
          <p className="text-medium">{description}</p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:gap-x-6 sm:gap-y-6 lg:grid-cols-[1fr_0.5fr] lg:gap-x-8 lg:gap-y-8">
          <div className="flex w-full flex-col items-center justify-center">
            <img
              src={image.src}
              alt={image.alt}
              className="aspect-[3/2] size-full rounded-image object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-x-6 gap-y-6 md:flex-row md:gap-y-8 lg:flex-col lg:gap-x-8">
            {stats.map((card, index) => (
              <StatsCard key={index} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StatsCard = (card: StatsProps) => {
  return (
    <Card className="flex w-full flex-col p-8">
      <h3 className="mb-5 text-h6 font-bold md:mb-6">{card.title}</h3>
      <h1 className="text-right text-h1 font-bold">{card.percentage}</h1>
      <div className="my-4 h-px w-full bg-scheme-border" />
      <p className="text-right">{card.description}</p>
    </Card>
  );
};

export const Stats45Defaults: Props = {
  tagline: "Tagline",
  heading: "Short heading goes here",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  image: {
    src: "https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg",
    alt: "Relume placeholder image",
  },
  stats: [
    {
      percentage: "30%",
      title: "Short heading goes here",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      percentage: "30%",
      title: "Short heading goes here",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      percentage: "30%",
      title: "Short heading goes here",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
  ],
};
