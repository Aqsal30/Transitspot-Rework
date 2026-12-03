import { MapContainer, TileLayer, useMap, Marker, Popup } from 'react-leaflet'
import type {Station} from '@/types/station'
type station = {
    Station: Station[];
}
type data = any
export default function Map({Station}:station){
    return(
        <div className='w-full h-screen bg-red-100'>
            <MapContainer center={[-6.1822261,106.795265]} zoom={13} scrollWheelZoom={false} style={{width:'100vw', height:'100vh'}}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                    {Station.map((data,i) => {
                        return(
                            <Marker position={[data.latitude, data.longitude]}>
                              <Popup>
                                {data.name}
                              </Popup>
                            </Marker>
                        )
                    })}
                    
                
            </MapContainer>
        </div>

)}