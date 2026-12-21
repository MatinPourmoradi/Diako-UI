import { Button, Comment } from "diakokit";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function Actions() {
  const [likes, setLikes] = useState(2);
  return (
    <div className="w-full max-w-lg">
      <Comment
        author={{ name: "Sara Ahmadi" }}
        time="2 h ago"
        actions={
          <>
            <Button size="sm" variant="ghost" leadingIcon={<Heart />} onClick={() => setLikes((n) => n + 1)}>
              {likes}
            </Button>
            <Button size="sm" variant="ghost">
              Reply
            </Button>
          </>
        }
        replies={
          <Comment author={{ name: "Leo Park" }} time="1 h ago">
            Agreed, I will update the figures tonight.
          </Comment>
        }
      >
        The Q3 numbers look off for the north region. Can someone check?
      </Comment>
    </div>
  );
}
