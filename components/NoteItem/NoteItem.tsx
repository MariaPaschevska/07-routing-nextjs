import Link from "next/link";
import type { Note } from "@/types/note";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "@/lib/api/notes";
import css from "./NoteItem.module.css";

type Props = {
  item: Note;
};

export default function NoteItem({ item }: Props) {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  return (
    <li key={item.id} className={css.listItem}>
      <h2 className={css.title}>{item.title}</h2>
      <p className={css.content}>{item.content}</p>
      <div className={css.footer}>
        <span className={css.tag}>{item.tag}</span>
        <Link href={`/notes/${item.id}`}>View details</Link>
        <button
          type="button"
          className={css.button}
          onClick={() => mutate(item.id)}
          disabled={isPending}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
