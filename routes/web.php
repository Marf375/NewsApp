<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ListNews;
use App\Http\Controllers\SearchNews;
use App\Http\Controllers\Categoryies;

Route::any('/', function () {
    return Inertia::render('App');
});
Route::get('/listnews',[ListNews::class,'index']);
Route::get('/Categoryies',[Categoryies::class,'index']);
Route::post('/ns',[SearchNews::class,'Search'])->name('news.Search');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
