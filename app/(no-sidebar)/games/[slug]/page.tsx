import { getGameDetails, getGameMovies, getGameScreenshots } from "@/features/games/api/server";
import BackButton from "@/features/games/components/ui/BackButton";
import ExpandableText from "@/features/games/components/ui/ExpandableText";
import { truncate } from "@/lib/utils";
import type { Metadata } from "next";
import Image from "next/image";

interface GamePageProps {
  params: Promise<{ slug: string }>;
}


export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = await getGameDetails(slug)

  const description =
    truncate(game.description_raw) ||
    `Details, ratings and platforms for ${game.name}.`;
  const image = game.background_image || "/assets/no-image-placeholder.webp";

  return {
    title: game.name,
    description,
    alternates: { canonical: `/games/${slug}` },
    openGraph: { title: game.name, description, images: [{ url: image }] },
    twitter: { card: "summary_large_image", title: game.name, description, images: [image] },
  };
}

const Gamepage = async ({ params }: GamePageProps) => {
  const gameSlug = (await params).slug;
  const game = await getGameDetails(gameSlug);

  const [screenshotsData, moviesData] = await Promise.all([
    getGameScreenshots(gameSlug),
    getGameMovies(gameSlug),
  ]);

  const screenshots = screenshotsData.results; 
  const movies = moviesData.results; 

  return (
    <>
      <BackButton />
      <section className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <h1 className="text-4xl font-black mb-4">{game.name}</h1>
          <ExpandableText text={game.description_raw} />
          {game.publishers && game.publishers.length > 0 && (
            <p className="text-muted-foreground">
              <span className="font-semibold dark:text-brand-light text-foreground">Published by: </span>
              {game.publishers.map((p) => p.name).join(", ")}
            </p>
          )}
        </section>

        <section className="flex flex-col gap-4">
          {movies.length > 0 ? (
            <video 
              controls 
              src={movies[0].data.max} 
              poster={movies[0].preview} 
              className="w-full rounded-lg aspect-video object-cover"
            />
          ) : (
            <Image src={game.background_image || "/assets/no-image-placeholder.webp"} width={400} height={400} alt={game.name} className="w-full rounded-lg aspect-video object-cover" />
          )}

          <div className="grid grid-cols-2 gap-2 mt-4">
            {screenshots.slice(0, 4).map((shot) => (
              <Image key={shot.id} src={shot.image} width={400} height={400} alt={game.name} className="rounded-md object-cover aspect-video" />
            ))}
          </div>
        </section>
      </section>
    </>
  );
};

export default Gamepage;