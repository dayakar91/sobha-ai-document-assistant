<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class DocumentController extends Controller
{
    public function index()
    {
        try {
            $url = rtrim(env('AI_SERVICE_URL', 'http://127.0.0.1:8001'), '/')
                . '/documents';

            $response = Http::timeout(15)->get($url);

            return response()->json(
                $response->successful() ? $response->json() : []
            );
        } catch (\Throwable $e) {
            return response()->json([]);
        }
    }

    public function upload(Request $request)
    {
        set_time_limit(300);

        $data = $request->validate([
            'document' => ['required', 'file', 'mimes:pdf', 'max:20480'],
            'document_name' => ['nullable', 'string', 'max:255'],
        ]);

        $file = $request->file('document');

        $documentName = $data['document_name']
            ?? pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);

        try {
            $url = rtrim(env('AI_SERVICE_URL', 'http://127.0.0.1:8001'), '/')
                . '/documents/upload';

            $response = Http::timeout(240)
                ->attach(
                    'file',
                    $file->get(),
                    $file->getClientOriginalName()
                )
                ->post($url, [
                    'document_name' => $documentName,
                    'approved' => 'false',
                ]);

            return response()->json(
                $response->json() ?? ['message' => 'AI service upload failed'],
                $response->status()
            );
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Unable to connect to Python AI service',
                'error' => $e->getMessage(),
            ], 503);
        }
    }
}