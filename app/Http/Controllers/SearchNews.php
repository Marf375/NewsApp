<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\Cache;
class SearchNews extends Controller
{
public function index() {
    
}
public function Search(Request $request)
{
     $payload = json_decode($request->getContent(), true);
    $query = $payload['query'] ?? '';
$Qr=$payload[''] ?? '';
    if (empty($query)) {
        return response()->json(['news' => [], 'message' => 'Query is empty']);
    }
    $token = '226f3ec5e2ca472a837e4073a5dc9ee7';
//    $token = '062f850a8bc5436e8c9a8d3d0beb339d';
// $token = '71c026cb81b24f85b2fb09e1212cc7dd';
    $url = 'https://api.worldnewsapi.com/search-news';

    $response = Http::get($url, [
        'source-country' => 'ru',
        'language' => 'ru',
        'api-key' => $token,
        'number' => 10,
        'text' => $query,
    ]);
\Log::info('API response:', [$response->json()]);
    $data = $response->json();
    $sortdata = [];

    if (isset($data['news'])) {
        foreach ($data['news'] as $item) {
            $sortdata[] = [
                'title'   => $item['title'] ?? '',
                'summary' => $item['summary'] ?? '',
                'url'     => $item['url'] ?? '',
                'author'  => $item['author'] ?? '',
                'image'   => $item['image'] ?? '',
                'publish_date'=>$item['publish_date'] ?? '',
            ];
        }
    }

    return response()->json([
        'data' => $sortdata
    ]);
}

}

