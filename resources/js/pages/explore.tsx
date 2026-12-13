import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useIsMobile } from '@/hooks/use-mobile';
import {Station} from '@/types'
import Map from '@/components/map';
import { useState } from 'react';
type ExploreData = {
    DataStasiun: Station[];
}
export default function Explore({DataStasiun}:ExploreData){
    const isMobile = useIsMobile()
    const [modalOpen, setmodalOpen] = useState(false)
    console.log(DataStasiun)
    return(
      
      <div className='min-h-screen w-full'>
        <Map data={DataStasiun}/>
      </div>

)}