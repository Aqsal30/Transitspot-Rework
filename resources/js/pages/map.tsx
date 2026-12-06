import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import type {Station} from '@/types/station'
type station = {
    station: Station[];
}
export default function Map({station}:station){
    return(
        <MapContainer center={[-6.1822261,106.795265]} zoom={10} scrollWheelZoom={false} style={{width:'100vw', height:'100dvh'}}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
                {station.map((data) => {
                    console.log(data.latitude)
                    return(
                        <Marker key={data.id} position={[data.latitude, data.longitude]}>
                          <Popup>
                            {data.name}
                          </Popup>
                        </Marker>
                    )
                })}
                
            
        </MapContainer>

)}