import { getGameDetails, getGameMovies, getGameScreenshots } from "@/features/games/api/server";
import ExpandableText from "@/features/games/components/ui/ExpandableText";
import Image from "next/image";

interface GamePageProps {
  params: Promise<{ slug: string }>;
}


const Gamepage = async ({ params }: GamePageProps) => {
  const gameSlug = (await params).slug;
  
  const [game, screenshotsData, moviesData] = await Promise.all([
    getGameDetails(gameSlug),
    getGameScreenshots(gameSlug),
    getGameMovies(gameSlug),
  ]);

  console.log(game)

  const screenshots = screenshotsData.results; 
  const movies = moviesData.results; 

  return (
    <main className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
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
          <Image src={game.background_image} width={400} height={400} alt="cover" className="w-full rounded-lg aspect-video object-cover" />
        )}

        <div className="grid grid-cols-2 gap-2 mt-4">
          {screenshots.slice(0, 4).map((shot: any) => (
            <Image key={shot.id} src={shot.image} width={400} height={400} alt="screenshot" className="rounded-md object-cover aspect-video" />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Gamepage;