<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\{Request, Database};

class TicketController
{
    public function index(Request $request): void
    {
        $tickets = Database::fetchAll('SELECT * FROM support_tickets ORDER BY created_at DESC');
        json_response(['tickets' => $tickets]);
    }

    public function store(Request $request): void
    {
        $data = $request->validate([
            'subject' => ['required'],
            'message' => ['required'],
        ]);

        $ticket = [
            'id' => 'ticket-' . uuid(),
            'user_id' => $request->input('user_id', ''),
            'subject' => $data['subject'],
            'message' => $data['message'],
            'status' => 'open',
            'created_at' => date('c'),
            'updated_at' => date('c'),
        ];

        Database::insert('support_tickets', $ticket);
        json_response($ticket, 201);
    }
}
