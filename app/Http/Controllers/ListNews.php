<?php
namespace App\Http\Controllers;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ListNews extends Controller
{
    public function index(){
         $token = '226f3ec5e2ca472a837e4073a5dc9ee7';
// $token = '71c026cb81b24f85b2fb09e1212cc7dd';
        // $token = '062f850a8bc5436e8c9a8d3d0beb339d';
        $url = 'https://api.worldnewsapi.com/search-news';
        $page = 1;
        $limit = 500;
    $language='ru';
    $source_country='en';
    
        $response = Http::get($url, [
        'source-country' => 'ru',
        'language' => 'ru',
        'api-key' => $token,
        'number' => 10,
        'latest-publish-date'=>Carbon::now()
    ]);
\Log::info('API response:', [$response->json()]);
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
        'publish_date'=>$item['publish_date'] ?? '',
    ];
} 
}
          return response()->json([
        'data' => $sortdata
    ]);
    
    }
}
