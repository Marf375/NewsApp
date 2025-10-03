<?php
namespace App\Http\Controllers;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ListNews extends Controller
{
    public function index(){

        $token ='226f3ec5e2ca472a837e4073a5dc9ee7';
        $url = 'https://api.worldnewsapi.com/search-news';
        $page = 1;
        $limit = 500;
    $language='ru';
    $source_country='en';
    
            $response = Http::get($url, [
               'source-country'=>'ru',
               'language'=>$language,
               'latest-publish-date'=>Carbon::now(),
               'api-key'=>$token,
                'number'=>'3',
            ]);
            $data = $response->json();
            $sortdata=[];
            if(isset($data['news'])){ 
                foreach($data['news'] as $item){
    $sortdata[]=[
        'title'=>$item['title'],
        'summary'=>$item['summary'],
        'url'=>$item['url'],
        'author'=>$item['author'],
        'image'=>$item['image'],
    ];
} 
}
           return Inertia::render('ListNews', [
    'data' => $sortdata,
]);
    
    }
}
