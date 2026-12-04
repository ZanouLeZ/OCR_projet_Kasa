import "./styles/Banner.sass";

export default function Banner({ text, opacity = 1, bgUrl = "" }) {
  return (
    <section
      className="banner"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, ${opacity}), rgba(0, 0, 0, ${opacity})), url(${bgUrl})`,
      }}
    >
      <h1>{text}</h1>
    </section>
  );
}
//commentaire : le composant Banner est un composant React qui affiche une bannière avec un texte, une opacité et une image de fond. Il utilise des styles définis dans le fichier banner.sass.