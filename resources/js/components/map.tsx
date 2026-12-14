import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet"
import Displayer from "./displayer"
import { useState } from "react"
import { Station } from "@/types"
type MapData = {
    data: Station[]
}

const Map = ({data}:MapData) =>{
    const [select, setSelect] = useState<Station | null>(null)
    console.log(data)
    return(
        <>
        <MapContainer center={[-6.1822261,106.795265]} zoom={11} zoomControl={false} scrollWheelZoom={true} touchZoom={true} style={{width:'100vw', height:'100dvh'}}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {data.map((d)=>{
                return(
                    <Marker key={d.id} position={[d.latitude, d.longitude]} eventHandlers={{
                        click: ()=>{
                            setSelect(d)
                        }}
                    }>
                    </Marker>
                
                )
              })}
                        
        </MapContainer>
        {select&&
            <Displayer data={select}
                        onclose={()=> setSelect(null)}/>
        }
        </>
    )
}

export default Map;