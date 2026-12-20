import { Button, Comment, CommentComposer } from "diakokit";
import { useState } from "react";

interface Note {
  id: number;
  text: string;
}

export default function Thread() {
  const [notes, setNotes] = useState<Note[]>([]);

  const add = (text: string) =>
    new Promise<void>((resolve, reject) =>
      setTimeout(() => {
        if (text.toLowerCase() === "fail")
          reject(new Error("Couldn’t send. Check your connection and try again."));
        else {
          setNotes((all) => [...all, { id: all.length + 1, text }]);
          resolve();
        }
      }, 800),
    );

  const reply = (
    <Button variant="link" size="sm">
      Reply
    </Button>
  );

  return (
    <div className="grid w-full max-w-xl gap-6">
      <ul className="m-0 grid list-none gap-6 p-0">
        <li>
          <Comment
            author={{ name: "Leila Rahimi" }}
            time="2 hours ago"
            actions={reply}
            replies={
              <Comment author={{ name: "Daniel Kim" }} time="1 hour ago" actions={reply}>
                Agreed. I’ll update the quote.
              </Comment>
            }
          >
            Budget is fine, but please order the 16 GB model so it lasts the full three years.
          </Comment>
        </li>
        {notes.map((note) => (
          <li key={note.id}>
            <Comment
              author={{ name: "You" }}
              time="Just now"
              actions={
                <>
                  <Button variant="link" size="sm">
                    Edit
                  </Button>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => setNotes((all) => all.filter((n) => n.id !== note.id))}
                  >
                    Delete
                  </Button>
                </>
              }
            >
              {note.text}
            </Comment>
          </li>
        ))}
      </ul>
      <CommentComposer onSubmit={add} onAttach={() => undefined} />
    </div>
  );
}
