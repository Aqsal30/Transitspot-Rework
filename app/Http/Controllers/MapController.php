<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Station;

class MapController extends Controller{
    
    public function index(){
        $station = Station::all();
        return Inertia::render('map',[
            'station'=> $station,
        ]);
    }
}