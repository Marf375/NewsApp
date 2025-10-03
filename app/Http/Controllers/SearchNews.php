<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Carbon\Carbon;
class SearchNews extends Controller
{

public function Search(Request $request)
{
     $payload = json_decode($request->getContent(), true);
    $query = $payload['query'] ?? '';

    if (empty($query)) {
        return response()->json(['news' => [], 'message' => 'Query is empty']);
    }
    $token = '226f3ec5e2ca472a837e4073a5dc9ee7';
    $url = 'https://api.worldnewsapi.com/search-news';

    $response = Http::get($url, [
        'source-country' => 'ru',
        'language' => 'ru',
        'latest-publish-date' => Carbon::now()->format('Y-m-d'),
        'api-key' => $token,
        'number' => 3,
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
            ];
        }
    }
    return response()->json([
        'news' => $sortdata
    ]);
}
}

