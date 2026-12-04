import type {Station} from '@/types/station'
type data = {
    station: Station[];
}
export default function Welcome({station} : data) {
    console.log(station)
    return (
        <main className="min-h-screen bg-white text-gray-900">
            <section className="px-6 py-20 text-center md:py-32">
                <h1 className="text-4xl font-bold md:text-6xl">Transitspot</h1>
                <p className="mx-auto mt-4 max-w-xl text-gray-600 md:text-lg">
                    Find train stations on the map, with their address and history.
                </p>
                <a
                    href="/map"
                    className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
                >
                    Open Map
                </a>
            </section>

            <section className="mx-auto max-w-6xl px-6 pb-20">
                <h2 className="mb-6 text-xl font-semibold">Featured stations</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {station.map((s) => (
                        <a
                            key={s.id}
                            href="#"
                            className="overflow-hidden rounded-xl border hover:shadow-md"
                        >
                            <img
                                src={s.image_url}
                                alt={s.name}
                                loading="lazy"
                                className="aspect-video w-full bg-gray-100 object-cover"
                            />
                            <div className="p-4">
                                <h3 className="font-semibold">{s.name}</h3>
                                <p className="text-sm text-gray-500">{s.address}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            <footer className="border-t py-6 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Transitspot
            </footer>
        </main>
    );
}