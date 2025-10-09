<?php
namespace App\Http\Controllers;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Http\Request;
use GuzzleHttp\Client;
use GuzzleHttp\Promise;

class Categoryies extends Controller
{
    public function isnfa(){
        
    }
    public function index(){
        $token = '062f850a8bc5436e8c9a8d3d0beb339d';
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
    ];
} 
}
          return response()->json([
        'data' => $sortdata
    ]);
    
    }
    }

