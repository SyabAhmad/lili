import Petals from "./Petals";

/**
 * Left panel of the split-screen reader: Lili's blossom images layered
 * as a collage (white backgrounds blend into the pink sky via multiply),
 * with petals still falling over everything.
 * Swap the files in public/images/ to change the artwork.
 */
export default function CherryTree() {
  return (
    <div className="cherry-tree" aria-hidden="true">
      {/* the tree in the corner, bottom-left */}
      <img
        className="tree-photo tree-photo-back"
        src="/images/blossom-tree-corner.jpg"
        alt=""
      />
      {/* the tall slender branch, full height on the right */}
      <img
        className="tree-photo tree-photo-tall"
        src="/images/blossom-branch-tall.jpg"
        alt=""
      />
      {/* lush cascading blossoms from the top-left */}
      <img
        className="tree-photo tree-photo-cascade"
        src="/images/blossom-cascade.png"
        alt=""
      />
      <Petals count={28} />
      <p className="tree-caption">
        <em>sakura</em> — the brief, beautiful bloom
      </p>
    </div>
  );
}
