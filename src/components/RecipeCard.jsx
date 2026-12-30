// A wavy rectangle: 14 waves across, 10 down
const wave =
  'M20 20 q34.3 -18 68.57 0' + ' t68.57 0'.repeat(13) +
  ' q18 33 0 66' + ' t0 66'.repeat(9) +
  ' q-34.3 18 -68.57 0' + ' t-68.57 0'.repeat(13) +
  ' q-18 -33 0 -66' + ' t0 -66'.repeat(9) + 'Z';

export function RecipeCard() {
  return (
    <div className="recipe">
      <svg viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
        <path d={wave} vectorEffect="non-scaling-stroke" />
      </svg>
      <h3>Audree’s Recipe</h3>
      <p className="serves">serves: anyone who loves a good design</p>
      <div className="cols">
        <div>
          <h4>ingredients</h4>
          <ul>
            <li>- A third-year Queen’s student</li>
            <li>- Love for drawing</li>
            <li>- A box of Prismacolors</li>
            <li>- VideoStar edits</li>
            <li>- Design, film, music + tech</li>
            <li>- A strong interest to learn</li>
          </ul>
        </div>
        <div>
          <h4>details</h4>
          <p>Ever since I was young, I've been passionate about design and creativity. From playing the guitar, to painting my heart out. </p>
          <p>I love to explore the intersection of design, film, music, and technology, and I strive to create meaningful experiences for users around the world.</p>
            <p>I am seeking summer 2027 internship opportunities and would love to show my skills off in a real-world setting.</p>
        </div>
      </div>
    </div>
  );
}