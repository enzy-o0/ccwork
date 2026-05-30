import { useNotes } from '../context/NotesContext';
import { NoteItem } from './NoteItem';

interface NoteListProps {
  selectedNoteId: string | null;
  onSelect: (id: string) => void;
}

export function NoteList({ selectedNoteId, onSelect }: NoteListProps) {
  const { notes, loading, deleteNote } = useNotes();

  if (loading) {
    return <p className="py-8 text-center text-sm text-muted-foreground">로딩 중...</p>;
  }

  if (notes.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">노트가 없습니다</p>;
  }

  return (
    <div className="space-y-2">
      <p className="px-1 pb-1 text-xs font-semibold uppercase text-muted-foreground">
        노트 {notes.length}개
      </p>
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          isSelected={note.id === selectedNoteId}
          onSelect={onSelect}
          onDelete={deleteNote}
        />
      ))}
    </div>
  );
}
