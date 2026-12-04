<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration{

    public function up(): void{
        Schema::create('station', function(Blueprint $table) {
            $table->id()->primary();
            $table->string('name');
            $table->integer('latitude');
            $table->integer('longitude');
            $table->string('address')->nullable();
            $table->string('description')->nullable();
            $table->string('history')->nullable();
            $table->string('image_path');
            $table->string('slug')->unique();
            $table->timestamp('created_at');
        })
    }

    public function down(): void{
        Schema::dropIfExist('station')
    }
}