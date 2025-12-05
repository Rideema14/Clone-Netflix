import trend1 from "../assets/trend1.png";
import trend2 from "../assets/t2.png";
import trend3 from "../assets/t3.png";
import trend4 from "../assets/t4.png";
import trend5 from "../assets/t5.png";
import trend6 from "../assets/t6.png";
import trend7 from "../assets/t7.png";

function Trends() {
  const movies = [
    { id: 1, url: trend1 },
    { id: 2, url: trend2 },
    { id: 3, url: trend3 },
    { id: 4, url: trend7 },
    { id: 5, url: trend6 },
    { id: 6, url: trend5 },
    { id: 7, url: trend4 },
    { id: 8, url: trend4 },
  ];

  return (
    <section className="py-10 bg-black text-white px-6 md:px-20">
      {/* Section title */}
      <h2 className="text-3xl md:text-4xl font-bold mb-6">Trending Now</h2>

      {/* Scrollable row */}
      <div className="flex gap-6 overflow-x-scroll snap-x snap-mandatory scrollbar-hide">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="relative group min-w-[150px] md:min-w-[200px] snap-start cursor-pointer"
          >
            {/* Movie image */}
            <img
              src={movie.url}
              alt={`Trending ${movie.id}`}
              className="rounded-2xl w-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl"
            />

            {/* Number overlay like Netflix */}
            <div className="absolute top-1 left-1 text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
              {movie.id}
            </div>

            {/* Optional hover overlay */}
            <div className="absolute inset-0 rounded-2xl bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Trends;
