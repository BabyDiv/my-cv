export default function AboutContent() {
  return (
    <section className="about flex justify-around items-center">
    <div>
      <h1 className="sr-only">About me</h1>
      <p className="about__text text-[var(--color-font-primary)] font-[300]">
        II’m a Web Designer & Frontend Developer passionate about creating <span className="font-[400] text-[#00A9FF]">visually appealing, clean, and user-friendly websites. </span>
         I combine design skills with frontend development to build responsive, functional, and intuitive web experiences.
      </p>
      <p className="about__text text-[var(--color-font-primary)] font-[300]">
        I have experience working on both <span className="font-[400] text-[#00A9FF]">freelance projects and commercial websites.</span>
      </p>
      <p className="about__text text-[var(--color-font-primary)] font-[300]">
        My toolkit includes Figma, HTML, CSS, SCSS, JavaScript, React, Next.js, Tailwind CSS, TypeScript, Shopify, Git, GitHub, and Webpack.
      </p>
    </div>
  </section>
  )
}