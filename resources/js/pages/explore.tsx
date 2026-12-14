import {Station} from '@/types'
import Map from '@/components/map';
import { useState } from 'react';
import Header from '@/components/header';
import SideDrawer from '@/components/sidedrawer';
type ExploreData = {
    DataStasiun: Station[];
}
export default function Explore({DataStasiun}:ExploreData){
    console.log(DataStasiun)
    return(      
      <div className='h-screen w-full flex bg-firstcolor'>
        <Header/>
        <SideDrawer/>
        <Map data={DataStasiun}/>
      </div>

)}