<?php
namespace App\Http\Controllers;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ListNews extends Controller
{
    public function index(){

        $token ='0773d244e98643198f5c6cb3c7334036';
        $url = 'https://api.worldnewsapi.com/search-news';
        $page = 1;
        $limit = 500;
    $language='en';
    $source_country='en';
    
            $response = Http::get($url, [
               'source-country'=>'us',
               'language'=>$language,
               'earliest-publish-date'=>Carbon::now(),
               'api-key'=>$token,
                'url',
                'title',
            ]);
            $data = $response->json();
           return Inertia::render('ListNews', [
    'data' => [$data],
]);
    
    }
}
