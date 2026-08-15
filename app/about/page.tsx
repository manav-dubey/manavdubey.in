export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <main className="page">
      <div className="eyebrow">About</div>
      <h1>A little about me.</h1>

      <div className="prose">
        <p>
          I&apos;m Manav. I&apos;m interested in technology, building things,
          learning, and understanding people and life a little better.
        </p>

        <p>
          I created this website for a simple reason: some thoughts deserve a
          place to live longer than a social media post.
        </p>

        <p>
          I&apos;ll write here whenever I have something worth remembering —
          lessons from mistakes, observations about life, experiences, or
          questions I&apos;m still figuring out.
        </p>

        <blockquote>
          You don&apos;t have to have everything figured out to keep moving.
        </blockquote>
      </div>
    </main>
  );
}