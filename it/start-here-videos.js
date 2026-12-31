/*
  Start Here — the video list, ITALIAN version (used by /it/start-here).
  Keep the "id", "youtube" and "tool" values the same as in /start-here-videos.js.

  To add a video, copy one of the { ... } blocks into the right stage's
  "videos" list and fill it in:
    youtube : the ID from the YouTube link (the part after "watch?v=")
    start   : optional, seconds into the video to start playing
    preface : optional, a large lead-in line shown above the title
    title   : the video's title as you want it shown
    by      : who made it (leave as '' if you'd rather not say)
    tool    : "ChatGPT", "Claude", "Claude Code", "Copilot", "Grok",
              or "All AI tools" for one that isn't about a single tool
              (those always show first in their stage)
    note    : your "What I like about it" note
    last    : optional, true keeps it at the end of its row
              (otherwise each visitor's chosen tool shows first)

  A stage with an empty videos list shows a "More videos coming soon" card.
*/
window.START_HERE_STAGES = [
  {
    id: 'starting-line',
    name: 'Ai blocchi di partenza',
    intro: "Le fai soprattutto domande, come a un motore di ricerca? È da lì che parte la maggior parte delle persone. Questi video ti mostrano cosa può fare davvero, e in poco tempo sarai più avanti di molti altri imprenditori.",
    videos: [
      {
        youtube: '4JNSP_Dfh4M',
        title: "Cos'è un LLM? L'AI spiegata in modo chiaro",
        by: 'Jay Mayor',
        tool: 'All AI tools',
        note: "Da vedere assolutamente, perché spiega cos'è davvero l'AI. Gran parte di ciò che sentiamo chiamare 'AI' è in realtà un LLM, un grande modello linguistico, ed è quello che c'è sotto ChatGPT, Claude e tutti gli altri."
      },
      {
        youtube: '33N-sveycoE',
        start: 192,
        title: 'Progetti e chat: le differenze',
        by: 'Tim Harris',
        tool: 'ChatGPT',
        note: 'Spiega in modo molto chiaro come funzionano le chat e i progetti. Sono le basi che tutti devono capire prima di costruire qualsiasi altra cosa.'
      }
    ]
  },
  {
    id: 'testing-the-waters',
    name: 'I primi passi',
    intro: "Hai provato, ma non è ancora diventata un'abitudine. Questi video ti mostrano la cosa che fa la differenza: far conoscere all'AI te e la tua attività.",
    videos: [
      {
        youtube: 'x85BP5Ltjak',
        title: 'Crea il tuo primo progetto',
        by: 'Morgan DeBaun',
        tool: 'ChatGPT',
        note: "Spiega molto bene come funziona la memoria del progetto, e come ottenere risposte che suonino come te e non come l'AI."
      },
      {
        youtube: 'r2vYObllqJU',
        title: 'Come usare Claude, passo dopo passo',
        by: 'Kevin Stratvert',
        tool: 'Claude',
        note: 'Copre le basi, poi passa subito a esempi reali e pratici di uso quotidiano di Claude, con un assaggio di come collegarlo ai tuoi altri strumenti.'
      },
      {
        youtube: 'lGSQV0lIGus',
        title: 'Come usare Grok, passo dopo passo',
        by: 'Kevin Stratvert',
        tool: 'Grok',
        note: 'Ottimo per scoprire alcuni modi di usare Grok e i suoi punti di forza. La parte al minuto 3:45, su come scrivere e modificare contenuti, è particolarmente utile.'
      }
    ]
  },
  {
    id: 'getting-traction',
    name: 'Prendere ritmo',
    intro: "La usi quasi ogni giorno. Ora facciamola lavorare in tutta la tua attività, e anche nella vita fuori dal lavoro. Molte delle persone con cui lavoro finiscono per usarla altrettanto a casa, e per stare al passo con i figli che ci stanno crescendo insieme.",
    videos: [
      {
        youtube: 'KBgZsV-0Fdo',
        title: 'Le 6 funzioni di Claude che ti danno un vantaggio',
        by: "Tristen O'Brien",
        tool: 'Claude',
        note: "Un'eccellente panoramica delle funzioni e dei prodotti di Claude. La parte che preferisco è la spiegazione delle Skills. Le Skills si usano in tutti i principali strumenti AI, ed è davvero importante conoscerle. Si parla anche di Claude Chat, Cowork, Dispatch (affidare a Claude un compito dal telefono mentre lavora sul tuo computer), Claude Code e plugin."
      },
      {
        youtube: 'TAirq97G7ow',
        title: 'Perché Grok si distingue, e come usarlo bene',
        by: 'Parker Prompts',
        tool: 'Grok',
        note: "Breve, incisivo e dritto al punto. È un vero sostenitore di Grok e ti dà tutti i motivi per cui si distingue da Claude, ChatGPT e gli altri. Vale sicuramente la pena guardarlo se, dopo tutto il clamore, ti stai chiedendo se provare Grok."
      }
    ]
  },
  {
    id: 'out-in-front',
    name: 'In testa al gruppo',
    intro: "Vuoi costruire qualcosa di tuo? Ecco tutto il necessario, passo dopo passo. Non saltare le basi per arrivare fin qui.",
    videos: [
      {
        youtube: '93zz5r1lbWc',
        title: 'Metti online la tua app Claude Code: GitHub → Vercel → il tuo dominio',
        by: 'Clearmud',
        tool: 'Claude Code',
        note: 'Scompone bene le parti complesse, e mostra in modo concreto e pratico come lavorano insieme Claude Code e Vercel.'
      },
      {
        youtube: 'pdjbSjaGGAA',
        preface: 'Vuoi iniziare a costruire qualcosa?',
        title: "Hai creato qualcosa di brillante con il vibe coding. E adesso?",
        by: 'Kyle Balmer',
        tool: 'Claude Code',
        note: "Mi piace molto come spiega le cose, in modo semplice. Ignora pure tutto ciò che non riguarda Claude Code, GitHub, Vercel e Supabase. Nel complesso è un video eccellente, e va un po' oltre per chi si sente avventuroso."
      },
      {
        youtube: 'q1IwR88mhaA',
        last: true,
        title: 'Crea i tuoi bot con Grok Bot',
        by: 'Charlie Chang',
        tool: 'Grok',
        note: "Entra subito nel vivo della creazione di bot. Creare il proprio assistente personale è uno degli usi più popolari tra gli utenti di Grok, e qui ti mostra come farlo. Anche il ritmo con cui spiega è eccellente."
      }
    ]
  }
];

/*
  The one "which AI is best?" video, shown on its own in a small card
  under the three questions. tools: every AI model it covers, each shown
  as a tag with its logo.
*/
window.START_HERE_FEATURE = {
  label: "Ti chiedi qual è l'AI migliore?",
  youtube: 'XjkUxkAYC0g',
  title: 'Tutti i modelli AI spiegati in 6 minuti',
  by: 'Whiteboard List Explained',
  length: '6 min',
  note: "Spiega ogni modello AI con parole semplici. Sei minuti ben spesi per chiunque si chieda quale sia il migliore.",
  tools: ['ChatGPT', 'Claude', 'Gemini', 'Grok', 'DeepSeek', 'Perplexity', 'OpenClaw', 'Llama']
};

/*
  The AI Security section, shown under the "which AI is best?" card.
  To add a video, copy the { ... } block into the "videos" list and fill it in.
  They show in the order they are listed here.
*/
window.START_HERE_SECURITY = {
  title: "Sicurezza e AI",
  intro: 'Cosa dovrebbe sapere ogni imprenditore per proteggere la propria azienda.',
  videos: [
    {
      youtube: 'qzQT1K8Z0yM',
      title: "Qualcuno ha creato un Claude Code per l'hacking",
      by: 'Better Stack',
      length: '6 min',
      note: "Mostra uno strumento AI capace di pianificare un tentativo di hacking e di eseguirlo da solo. A tratti è un po' tecnico, ma fa capire bene perché la sicurezza conta per ogni azienda."
    }
  ]
};
