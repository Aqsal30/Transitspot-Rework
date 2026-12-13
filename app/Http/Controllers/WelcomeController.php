<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Station;

class WelcomeController extends Controller{
    
    public function index(){
        $Data = Station::all();
        return Inertia::render('welcome',[
            'data'=> $Data,
        ]);
    }
}