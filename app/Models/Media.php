<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Folder;

class Media extends Model
{
    protected $fillable = [
        'company_id',
        'folder_id',
        'guest_id',
        'file_type',
        'original_name',
        'file_path',
        'thumbnail_path',
        'file_size',
        'mime_type',
        'is_visible',
        'uploaded_by',
        'uploaded_at',
    ];

    protected $casts = [
        'is_visible' => 'boolean',
        'uploaded_at' => 'datetime',
    ];

    protected $appends = [
        'file_url',
        'thumbnail_url',
    ];

    public function company()
    {
        return $this->belongsTo(User::class, 'company_id');
    }

    public function guest()
    {
        return $this->belongsTo(User::class, 'guest_id');
    }

    public function folder()
    {
        return $this->belongsTo(Folder::class, 'folder_id');
    }

    public function getFileUrlAttribute()
    {
        return $this->file_path
            ? asset('storage/' . $this->file_path)
            : null;
    }

    public function getThumbnailUrlAttribute()
    {
        return $this->thumbnail_path
            ? asset('storage/' . $this->thumbnail_path)
            : null;
    }
}