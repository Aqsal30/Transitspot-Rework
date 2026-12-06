import type {Station} from '@/types/station'
import { useState } from 'react';

import { BookOpen, FolderGit2, House, HouseIcon, InfoIcon, LayoutGrid, LeafIcon, MapIcon, MenuIcon, NotepadText, TrainFront } from 'lucide-react';
import Drawer from '@/components/ui/drawer';
import { Link } from '@inertiajs/react';

type data = {
    station: Station[];
}
export default function Welcome({station} : data) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (

        <main className="min-h-screen w-full">
            <div className='bg-linear-to-b from-fourthcolor to-fifthcolor'>
                <Drawer/>
                <div className="px-6 py-15 text-secondcolor text-center md:py-32">
                    <p className='text-4xl font-bold'>Discover the stories</p> 
                    <p className='text-4xl font-bold'>behind every station</p>
                    <p className="mx-auto mt-4 max-w-xxl font-bold md:text-2xl">
                        Find train stations on the map, with their address and history.
                    </p>
                    <a
                        href="/map"
                        className="mt-8 inline-block rounded-lg bg-thirdcolor px-8 py-3 font-semibold text-secondcolor hover:bg-blue-700"
                    >
                        Open Map
                    </a>
                </div>
            </div>
            <section className="mx-auto bg-fifthcolor text-black w-full px-6 pb-20">
                <h2 className="mb-6 text-xl font-semibold">Featured stations</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {station.map((s) => (
                        <a
                            key={s.id}
                            href="#"
                            className="overflow-hidden bg-thirdcolor rounded-xl border hover:shadow-md"
                        >
                            <img
                                src={s.image_url}
                                alt={s.name}
                                loading="lazy"
                                className="aspect-video w-full object-cover"
                            />
                            <div className="p-4">
                                <h3 className="text-secondcolor font-semibold">{s.name}</h3>
                                <p className="text-sm text-secondcolor">{s.address}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            <footer className="border-t py-6 text-center text-sm text-white">
                © {new Date().getFullYear()} Transitspot
            </footer>
        </main>
    );
}