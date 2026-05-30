import { Note } from '../types/note';

interface NoteItemProps {
  note: Note;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => Promise<void>;
}

export function NoteItem({ note, isSelected, onSelect, onDelete }: NoteItemProps) {
  return (
    <div
      onClick={() => onSelect(note.id)}
      className={`cursor-pointer rounded-2xl border bg-card p-4 transition-all ${
        isSelected
          ? 'border-foreground shadow-[0_2px_12px_rgba(0,0,0,0.12)]'
          : 'border-border hover:shadow-[0_2px_8px_rgba(0,0,0,0.07)]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="line-clamp-1 flex-1 text-sm font-semibold text-foreground">
          {note.title || '(제목 없음)'}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id).catch(console.error);
          }}
          className="shrink-0 text-xs text-muted-foreground transition-colors hover:text-destructive"
        >
          삭제
        </button>
      </div>
      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
        {note.content || '(내용 없음)'}
      </p>
      <p className="mt-2 text-[10px] text-muted-foreground/70">
        {new Date(note.updatedAt).toLocaleDateString('ko-KR')}
      </p>
    </div>
  );
}
