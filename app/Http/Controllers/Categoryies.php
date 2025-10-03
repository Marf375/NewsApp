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
    public function index(){

        $token ='0773d244e98643198f5c6cb3c7334036';
        $url = 'https://api.worldnewsapi.com/search-news';
        $page = 1;
        $limit = 500;
    $language='ru';
    $source_country='ru';
    $earliest_publish_date=Carbon::now();
    $client = new Client(['timeout' => 30]);
     $promises = [
        'It'=>$client->getAsync($url,[
            'query' => [
                'source-country'=>'ru',
               'language'=>$language,
               'earliest-publish-date'=>Carbon::now(),
               'api-key'=>$token,
               'category'=>'',]]),

        'politics'=>$client->getAsync($url,[
    'query' => [
                'source-country'=>'ru',
               'language'=>$language,
               'earliest-publish-date'=>Carbon::now(),
               'api-key'=>$token,
               'category'=>'',]])
        ];
 $results = Promise\Utils::settle($promises)->wait();
     foreach ($results as $key => $result) {
                if ($result['state'] === 'fulfilled') {
                    $response = $result['value'];
                    $data[$key] = json_decode($response->getBody(), true);
                }
            }
            $data = $response->json();
           return Inertia::render('ListNews', [
         'data' => $data,
]);
    
    }
}
