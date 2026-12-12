export default function Page() {
  return (
    <>
      <h1>How I Git</h1>
      <p className="secondary-text">Living Artifact</p>
      <hr />
      <p>
        <em>This is basically so I don&apos;t forget things.</em>
      </p>
      <h2>Pruning local branches</h2>
      <p>
        I use <code>git branch</code> a lot to check branch names before
        switching to them, and I really hate it when the list gets clogged up
        with 20+ old branches.
      </p>
      <p>Git has a native way to prune stale remote-tracking branches:</p>
      <pre>
        <code>{"git fetch --prune\n"}</code>
      </pre>
      <p>
        But that only removes the remote references - like{" "}
        <code>origin/old-branch</code> - it doesn&apos;t delete the actual
        branch, even if the remote branch it was tracking no longer exists.
      </p>
      <p>So to clean those up, I use this:</p>
      <pre>
        <code>{`git fetch --prune && \\
git branch --format='%(refname:short) %(upstream:track)' | \\
awk '$2 == "[gone]" {print $1}' | \\
xargs git branch -d
`}</code>
      </pre>
      <ul>
        <li>
          <div>
            <code>git fetch --prune</code> updates your remote-tracking
            information and removes stale remote branch references.
          </div>
        </li>
        <li>
          <div>
            <code>{"git branch --format='%(refname:short) %(upstream:track)'"}</code>{" "}
            lists local branches with just their name and upstream tracking
            status.
          </div>
        </li>
        <li>
          <div>
            <code>{`awk '$2 == "[gone]" {print $1}'`}</code> finds branches
            whose upstream branch has gone away, then prints the local branch
            name.
          </div>
        </li>
        <li>
          <div>
            <code>xargs git branch -d</code> passes those branch names to Git and
            deletes them. If you want to delete branches that aren&apos;t fully
            merged, swap <code>-d</code> for <code>-D</code>.
          </div>
        </li>
      </ul>
    </>
  );
}
