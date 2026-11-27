const FAQ_ITEMS = [
  {
    question: "Qu'est-ce que Prayerpoint ?",
    answer:  
    'Prayerpoint est une application mobile qui rassemble une génération passionnée par Jésus autour de la prière, de la Parole de Dieu et de l\'évangélisation. Elle permet de trouver des points de prière, de rejoindre ou créer des communautés, de partager des requêtes, de prier ensemble et de témoigner de Christ dans son environnement. Au-delà de la croissance spirituelle, Prayerpoint encourage également les croyants à réfléchir, collaborer et développer des idées innovantes pour répondre aux défis de notre société dans des domaines tels que l\'éducation, la santé, l\'agriculture, le commerce , la technologie et bien d\'autres. Notre vision : unir une génération qui prie, qui agit et qui transforme sa société avec Christ au centre.'  
    },
  {
    question: 'Comment trouver un point de prière près de moi ?',
    answer: 'Tu cherches parmi les points de prière situés dans un rayon de 15 km autour de ta zone.',
  },
  {
    question: "Puis-je envoyer une requête sans donner mon nom ?",
    answer:
      "Oui. Tu peux soumettre une requête personnelle ou pour quelqu'un d'autre, en restant anonyme ou non. L'application peut aussi te proposer des versets ou reformuler ta requête.",
  },
  {
    question: 'Comment créer une communauté de prière ?',
    answer:
      "Tu crées une communauté autour d'un point de prière, avec des personnes de la même zone. Les prédicateurs du groupe ont un espace pour partager la Parole.",
  },
  {
    question: "Comment m'inscrire ?",
    answer:
      "Avec ton numéro de téléphone et un code OTP, puis ton email, ton nom et ton prénom. L'église de provenance est facultative. Une vérification d'identité (carte d'identité, passeport ou permis de conduire) est prévue pour la sécurité.",
  },
  {
    question: "L'application est-elle réservée à une église ?",
    answer:
      'Non. Prayerpoint est non confessionnelle. Les non-croyants peuvent aussi se connecter pour prier.',
  },
  {
    question: 'Comment la sécurité de la communauté est-elle assurée ?',
    answer:
      "Par la vérification d'identité, l'évaluation de chaque rencontre de prière, le signalement des problèmes et des CGU fondées sur la Bible, la foi, la prière et l'amour.",
  },
  {
    question: "Quand l'application sera-t-elle disponible ?",
    answer:
      'Elle est en construction et sera sur Play Store et App Store. Laisse ton WhatsApp ou ton email dans la liste d\'attente pour être prévenu du lancement.',
  },
];

export function FaqSection() {
  return (
    <section
      className="flex flex-col gap-10 bg-white px-5 py-16 text-center sm:px-20 sm:py-[72px] lg:h-[940px]"
    >
      <h2 style={{ margin: 0, textAlign: 'center', font: '700 40px Poppins, sans-serif' }}>
        Questions fréquentes
      </h2>
      <div
        style={{
          width: 880,
          maxWidth: '100%',
          alignSelf: 'center',
          borderTop: '1px solid #E3E3E3',
          textAlign: 'left',
        }}
      >
        {FAQ_ITEMS.map((item, index) => (
          <details
            key={item.question}
            name="faq"
            open={index === 0}
            style={{ borderBottom: '1px solid #E3E3E3' }}
          >
            <summary
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 24,
                padding: '22px 8px',
                listStyle: 'none',
                cursor: 'pointer',
                font: '600 19px/1.3 Poppins, sans-serif',
              }}
            >
              <span>{item.question}</span>
              <svg
                className="pm"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={{ flex: 'none', color: '#D62828', transition: 'transform .2s' }}
              >
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </summary>
            <p
              style={{
                margin: 0,
                padding: '0 56px 24px 8px',
                fontSize: 16,
                lineHeight: 1.55,
                color: '#6B6B6B',
              }}
            >
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
