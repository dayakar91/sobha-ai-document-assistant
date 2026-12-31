<?php

namespace App\Http\Controllers;

use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class ChatController extends Controller
{
    private array $suggestions = [
        'What is the maximum concrete temperature at placement?',
        'Are cube tests required for grade C50?',
        'When must the pour card be submitted?',
        'How soon should curing start?',
        'What is the lifting radius of the tower crane?',
    ];

    public function questions() { return response()->json($this->suggestions); }

    public function ask(Request $request)
    {
        set_time_limit(300);

        $data = $request->validate([
            'question' => ['required', 'string', 'min:3', 'max:2000'],
            'conversation_id' => ['nullable', 'uuid'],
        ]);

        $conversation = isset($data['conversation_id'])
            ? Conversation::find($data['conversation_id'])
            : null;
        if (!$conversation) $conversation = Conversation::create(['id' => (string) Str::uuid(), 'title' => Str::limit($data['question'], 70)]);

        $userMessage = $conversation->messages()->create(['role' => 'user', 'content' => $data['question']]);
        try {
            $base = rtrim(env('AI_SERVICE_URL', 'http://127.0.0.1:8001'), '/');
            $ai = Http::timeout(240)->post($base . '/ask', ['question' => $data['question'], 'top_k' => 4]);
            if (!$ai->successful()) throw new \RuntimeException('AI service returned HTTP ' . $ai->status());
            $result = $ai->json();
        } catch (\Throwable $e) {
            $result = ['answer' => 'The AI document service is currently unavailable. Please try again later.', 'sources' => [], 'mode' => 'service_unavailable'];
        }
        $assistantMessage = $conversation->messages()->create([
            'role' => 'assistant', 'content' => $result['answer'] ?? 'No answer returned.',
            'sources' => $result['sources'] ?? [], 'mode' => $result['mode'] ?? 'unknown',
        ]);
        return response()->json([
            'conversation_id' => $conversation->id,
            'question' => $userMessage->content,
            'answer' => $assistantMessage->content,
            'sources' => $assistantMessage->sources ?? [],
            'mode' => $assistantMessage->mode,
            'created_at' => $assistantMessage->created_at,
        ]);
    }

    public function show(Conversation $conversation)
    {
        return response()->json(['conversation_id' => $conversation->id, 'messages' => $conversation->messages()->orderBy('created_at')->get()]);
    }

    public function destroy(Conversation $conversation)
    {
        $conversation->delete();
        return response()->json(['message' => 'Conversation cleared']);
    }
}
