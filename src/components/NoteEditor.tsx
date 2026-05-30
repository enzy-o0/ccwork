import { useState, useEffect, type KeyboardEvent } from 'react';
import { useNotes } from '../context/NotesContext';

interface NoteEditorProps {
  selectedNoteId: string | null;
  isCreating: boolean;
  onDone: () => void;
}

export function NoteEditor({ selectedNoteId, isCreating, onDone }: NoteEditorProps) {
  const { notes, createNote, updateNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);

  const selectedNote = notes.find((n) => n.id === selectedNoteId);

  // 선택된 노트가 바뀔 때 폼 동기화
  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title);
      setContent(selectedNote.content);
      setTags(selectedNote.tags ?? []);
      setTagInput('');
    } else if (isCreating) {
      setTitle('');
      setContent('');
      setTags([]);
      setTagInput('');
    }
  }, [selectedNote, isCreating]);

  const handleAddTag = () => {
    const nextTag = tagInput.trim();
    if (!nextTag) return;

    const alreadyExists = tags.some((tag) => tag.trim().toLowerCase() === nextTag.toLowerCase());

    if (alreadyExists) {
      setTagInput('');
      return;
    }

    setTags((prev) => [...prev, nextTag]);
    setTagInput('');
  };

  const handleTagKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleDeleteTag = (tagToDelete: string) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToDelete));
  };

  const handleSave = async () => {
    if (!title.trim()) {
      console.error('Title is required');
      return;
    }

    setSaving(true);
    try {
      if (isCreating) {
        await createNote(title, content, tags);
      } else if (selectedNoteId) {
        await updateNote(selectedNoteId, { title, content, tags });
      }
      onDone();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  // 아무것도 선택 안 된 상태
  if (!isCreating && !selectedNoteId) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="space-y-3 text-center">
          <p className="text-5xl">📝</p>
          <p className="text-sm text-muted-foreground">노트를 선택하거나 새 노트를 만드세요</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl rounded-3xl border border-border bg-card px-8 py-8 shadow-[0_2px_12px_rgba(0,0,0,0.07)] sm:px-12">
      <p className="mb-6 text-xs font-semibold uppercase text-muted-foreground">
        {isCreating ? '새 노트' : '노트 편집'}
      </p>

      <div className="space-y-6">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase text-muted-foreground">
            제목
          </span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목"
            className="w-full rounded-xl border border-border bg-card px-4 py-3 text-xl font-bold text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-foreground"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase text-muted-foreground">
            내용
          </span>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="내용을 입력하세요..."
            rows={13}
            className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-base leading-relaxed text-foreground/70 outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-foreground"
          />
        </label>

        <div>
          <label
            htmlFor="tag-input"
            className="mb-2 block text-xs font-semibold uppercase text-muted-foreground"
          >
            태그
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="tag-input"
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              placeholder="예: react"
              className="min-w-0 flex-1 rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-foreground"
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="rounded-xl bg-muted px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-border"
            >
              추가
            </button>
          </div>

          {tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex max-w-full items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  <span className="truncate">#{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteTag(tag)}
                    aria-label={`${tag} 태그 삭제`}
                    className="text-muted-foreground/60 transition-colors hover:text-destructive"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-xl bg-foreground px-5 py-2.5 text-sm font-semibold text-card transition-opacity hover:opacity-75 disabled:opacity-40"
        >
          {saving ? '저장 중...' : '저장'}
        </button>
        <button
          onClick={onDone}
          className="rounded-xl bg-muted px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-border"
        >
          취소
        </button>
      </div>
    </div>
  );
}
