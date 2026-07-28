import type { Metadata } from "next";
import SiteApp from "../SiteApp";
import { guideBySlug, routeCards } from "../content";

type RoutePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return routeCards.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({
  params,
}: RoutePageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = routeCards.find((item) => item.slug === slug);
  const guide = guideBySlug[slug];
  if (!route) {
    return {
      title: "Page not found",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: route.label,
    description: guide?.description ?? route.description,
  };
}

export default async function RoutePage({ params }: RoutePageProps) {
  const { slug } = await params;
  return <SiteApp route={slug} />;
}
