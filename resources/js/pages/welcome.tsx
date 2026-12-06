import Sidebar from '@/components/sidebar';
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
            <Drawer
                isOpen={sidebarOpen}
                isClose={() => setSidebarOpen(false)}
            />
            <div className='bg-linear-to-b from-sky-500 to-white'>
                <div className='h-20 w-full flex items-center justify-between'>
                    <Link href={'/'} className='flex items-center flex-1 h-15 ml-4'>
                        <div>
                            <TrainFront size={25}/>
                        </div>
                        <h1 className="text-2xl font-bold md:text-6xl">Transitspot</h1>
                    </Link>
                    <div className="flex justify-end items-center flex-1">
                        <button className='mr-3' onClick={() => setSidebarOpen(true)}>
                            <MenuIcon size={30} strokeWidth={3}/>
                        </button>
                    </div>
                </div>

                <div className="px-6 py-15 text-center md:py-32">
                    <p className='text-4xl font-bold'>Discover the stories</p> 
                    <p className='text-4xl font-bold'>behind every station</p>
                    <p className="mx-auto mt-4 max-w-xl font-bold md:text-lg">
                        Find train stations on the map, with their address and history.
                    </p>
                    <a
                        href="/map"
                        className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Open Map
                    </a>
                </div>
            </div>
            <section className="mx-auto bg-white text-black max-w-6xl px-6 pb-20">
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

            <footer className="border-t py-6 text-center text-sm text-white">
                © {new Date().getFullYear()} Transitspot
            </footer>
        </main>
    );
}