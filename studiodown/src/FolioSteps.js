// ── FOLIO WEBSITE DISCOVERY ──
// Designed to capture the decisions needed for a later design and build brief.

const STEPS = [
  {
    id: "brief",
    stage: "01",
    title: "The brief.",
    subtitle: "Let’s agree on what this site needs to do before we decide how it should look.",
    fields: [
      { key: "sitePurpose", label: "What is the site’s main job right now?", type: "select", options: ["Introduce FOLIO to industry partners and financiers", "Build a public-facing home for the film", "Support cast, finance and sales conversations", "Support a festival or market launch", "Present FOLIO alongside Yellow-Tail", "A combination of these"], required: true },
      { key: "primaryAudience", label: "Who is the primary audience at launch?", type: "multiselect", options: ["Producers and financiers", "Sales agents and distributors", "Cast and representatives", "Festival programmers", "Press and industry", "General film audience", "Potential creative collaborators"], required: true },
      { key: "primaryAction", label: "What should the most important visitor do?", type: "select", options: ["Request the deck or more information", "Contact the production", "Join a mailing list", "Learn about the film and team", "Arrange a meeting", "There is no single action yet"], required: true },
      { key: "siteSuccess", label: "How will we know the site is working?", type: "textarea", placeholder: "For example: it makes a sales agent understand the film in under two minutes; it creates confidence in the package; it generates qualified introductions.", required: true },
    ],
  },
  {
    id: "story",
    stage: "02",
    title: "The story.",
    subtitle: "We have the director’s vision and screenplay context. Help us establish the public-facing version.",
    fields: [
      { key: "canonicalTitle", label: "What is the exact title treatment for the site?", type: "text", placeholder: "e.g. FOLIO, Folio, or FOLIO: a film by Tosin Oshinyemi", required: true },
      { key: "approvedLogline", label: "What is the approved logline?", type: "textarea", placeholder: "The concise, public one-liner. It should lead with the thriller hook and stakes, rather than explain the philosophy.", required: true },
      { key: "approvedSynopsis", label: "What synopsis can we publish?", type: "textarea", placeholder: "A short, spoiler-conscious summary for the site. Please note the level of detail you are comfortable revealing.", required: true },
      { key: "storyGuardrails", label: "What must the site avoid revealing or mishandling?", type: "textarea", placeholder: "Spoilers, plot points, characters, themes, language, or sensitivities around abuse and violence. Include any wording that is off-limits.", required: true },
      { key: "yellowTailConnection", label: "How should Yellow-Tail connect to FOLIO on this site?", type: "select", options: ["Make the diptych connection a central idea", "Include a clear but secondary connection", "Mention it only in the director or production context", "Keep Yellow-Tail separate for now"], required: true },
    ],
  },
  {
    id: "positioning",
    stage: "03",
    title: "The proposition.",
    subtitle: "FOLIO sits between an elevated psychological thriller and a premium commercial package. Decide what leads.",
    fields: [
      { key: "genreFraming", label: "Which public framing feels most accurate?", type: "select", options: ["A psychological thriller", "An elevated psychological thriller", "A philosophical thriller", "A prestige adult thriller", "A character-led thriller", "A blend — describe it below"], required: true },
      { key: "positioningNotes", label: "What should visitors understand first about the film’s promise?", type: "textarea", placeholder: "For example: the threat and moral pressure; the beautiful but deceptive island world; the director’s authorial vision; or the calibre of the package.", required: true },
      { key: "publicStatus", label: "What development status can we state publicly?", type: "select", options: ["In development", "Screenplay in development", "Screenplay complete", "Packaging cast and finance", "Pre-production", "Keep status private for now"], required: true },
      { key: "proofPoints", label: "Which credentials or proof points may appear on the site?", type: "multiselect", options: ["Tosin Oshinyemi / Indelible Pictures Group", "Geoffrey Fletcher as screenwriter", "Michael Winterbottom as executive producer", "Mike Canzoniero / MCM Creative", "Ilenka Jelowicki / casting", "Yellow-Tail as the companion short", "Budget, finance, or sales positioning", "None until approvals are confirmed"], required: true },
      { key: "claimsToAvoid", label: "Which names, attachments, claims, or commercial details must remain private?", type: "textarea", placeholder: "For example: cast targets rather than confirmed cast, budget, sales estimates, finance conversations, or specific partner status.", required: true },
    ],
  },
  {
    id: "world",
    stage: "04",
    title: "The world.",
    subtitle: "The source material points to a seductive, controlled world with pressure underneath it. Tell us what the site should make people feel.",
    fields: [
      { key: "emotionalTakeaway", label: "After 30 seconds on the site, what should a visitor feel?", type: "textarea", placeholder: "e.g. seduced by the beauty but aware that something is wrong; confident this is a premium, intelligent thriller; compelled to learn more.", required: true },
      { key: "toneWords", label: "Three to five words for the site’s tone", type: "text", placeholder: "e.g. controlled, sun-bleached, unsettling, elegant, intimate", required: true },
      { key: "toneAvoid", label: "What should it definitely not feel like?", type: "text", placeholder: "e.g. generic pitch deck, horror cliché, luxury travel site, over-explained, bleak", required: true },
      { key: "visualDirection", label: "Which visual direction is closest?", type: "pairs", pairs: [["Sunlit seduction", "Nocturnal menace"], ["Restrained and editorial", "Immersive and cinematic"], ["Clean architectural order", "Raw volcanic exposure"], ["Image-led", "Typography-led"], ["Mystery and implication", "Direct thriller stakes"]] },
      { key: "visualAnchors", label: "Which FOLIO visual motifs should be central?", type: "multiselect", options: ["Lanzarote’s volcanic landscape", "Mediterranean water and light", "Glass, reflections and refraction", "Frames, screens and photography", "The Crown / curated hotel world", "Bodies, proximity and silence", "Phones, sound and distance", "The yellow-tail / caterpillar motif"], required: true },
      { key: "referenceNotes", label: "Which references should guide the site — and what should we take from them?", type: "textarea", placeholder: "The current material references La Piscine, A Bigger Splash, Hopper, Guadagnino, Almodóvar and more. Add, remove, or explain the useful qualities.", required: false },
    ],
  },
  {
    id: "people",
    stage: "05",
    title: "The people.",
    subtitle: "Let’s establish who can be shown, credited and contacted — only with approved information.",
    fields: [
      { key: "featuredPeople", label: "Who should the site feature at launch?", type: "multiselect", options: ["Tosin Oshinyemi — writer / director / producer", "Indelible Pictures Group", "Geoffrey Fletcher — screenwriter", "Michael Winterbottom — executive producer", "Mike Canzoniero / MCM Creative", "Ilenka Jelowicki — casting director", "Confirmed cast only", "No people section yet"], required: true },
      { key: "approvedBios", label: "What biography material is approved and ready to use?", type: "textarea", placeholder: "List what exists, who has signed it off, and whether StudioDown should edit it for the site.", required: true },
      { key: "castPolicy", label: "How should casting be handled?", type: "select", options: ["Show only fully confirmed cast", "Show confirmed cast and selected announcements", "Keep all casting private", "Use role descriptions without names", "Not decided yet"], required: true },
      { key: "pressContact", label: "Who should receive industry, press or partner enquiries?", type: "textarea", placeholder: "Name, role, email, and which enquiries they should receive. Leave blank if this is still to be decided.", required: false },
    ],
  },
  {
    id: "assets",
    stage: "06",
    title: "The materials.",
    subtitle: "A strong site will depend on using the right assets, with the right permissions.",
    fields: [
      { key: "availableAssets", label: "What can you provide now?", type: "multiselect", options: ["Approved logo or title treatment", "Director’s vision deck", "Lookbook / mood boards", "Screenplay excerpts", "Approved synopsis and logline", "Director portrait", "Team headshots", "Lanzarote location imagery", "Original photography", "Concept art or stills", "Yellow-Tail assets", "Production company logos", "No final assets yet"], required: true },
      { key: "assetRights", label: "What are the usage rights and restrictions?", type: "textarea", placeholder: "Tell us what is cleared for a public website, what is confidential, who owns it, and any required credits or licences.", required: true },
      { key: "missingAssets", label: "What is missing but important to the site?", type: "textarea", placeholder: "e.g. title treatment, a director portrait, location shoot, teaser, cast photography, approved key art or a downloadable deck.", required: false },
      { key: "assetDelivery", label: "Where will final files be shared?", type: "text", placeholder: "e.g. Google Drive, Dropbox, Frame.io, a shared folder, or another workflow", required: true },
    ],
  },
  {
    id: "content",
    stage: "07",
    title: "The site.",
    subtitle: "Choose the story the site should tell and the depth each visitor needs.",
    fields: [
      { key: "siteSections", label: "Which sections are essential at launch?", type: "multiselect", options: ["Hero / title reveal", "Logline and synopsis", "The world of FOLIO", "Director’s statement", "Visual language and references", "Characters", "Cast and crew", "Production company", "Yellow-Tail connection", "Downloadable deck or lookbook", "Contact / enquiries", "Newsletter signup", "News or development updates"], required: true },
      { key: "contentDepth", label: "How much of the creative material should live on the site?", type: "select", options: ["A focused, concise presentation", "A rich project world with substantial editorial content", "A short public site plus gated industry material", "A private industry-facing site only", "Not decided yet"], required: true },
      { key: "gatedContent", label: "Should any material be private or gated?", type: "multiselect", options: ["No — everything is public", "Director’s deck", "Lookbook", "Screenplay excerpt", "Finance / sales materials", "Contact details", "Password-protected industry area", "Email capture before download"], required: true },
      { key: "copyOwner", label: "Who provides and approves the final copy?", type: "textarea", placeholder: "Name the source of truth, who has final sign-off, and whether you want StudioDown to draft/edit from the supplied materials.", required: true },
    ],
  },
  {
    id: "experience",
    stage: "08",
    title: "The experience.",
    subtitle: "Define the interactions and practical features that will make the site useful.",
    fields: [
      { key: "siteFeatures", label: "What does the site need to do?", type: "multiselect", options: ["Contact form", "Email newsletter signup", "Download files", "Password-protected content", "Video or teaser embed", "Full-screen image gallery", "Press kit downloads", "Social links", "Simple updates / news", "Analytics", "Nothing beyond an elegant information site"], required: true },
      { key: "newsletterProvider", label: "Which newsletter or CRM provider should we connect?", type: "select", options: ["Mailchimp", "Kit", "Beehiiv", "HubSpot", "Another provider — specify below", "No newsletter at launch", "Not decided yet"], required: true },
      { key: "existingServices", label: "What existing services or accounts must we use?", type: "textarea", placeholder: "Domain registrar, email platform, analytics, video host, social accounts, file storage or any other technical constraints.", required: false },
      { key: "privacyRequirements", label: "Are there legal, privacy or accessibility requirements we should plan for?", type: "textarea", placeholder: "For example: GDPR, cookie consent, a privacy policy, accessibility standards, legal credits or a confidentiality notice.", required: false },
    ],
  },
  {
    id: "launch",
    stage: "09",
    title: "The launch.",
    subtitle: "We need enough practical context to sequence the work and make the site live safely.",
    fields: [
      { key: "launchMoment", label: "What should the site be ready for?", type: "select", options: ["An immediate private share", "Cast or finance outreach", "Sales-agent outreach", "A festival or market", "A public announcement", "Pre-production", "No fixed moment yet"], required: true },
      { key: "launchDate", label: "What is the target launch date or critical deadline?", type: "text", placeholder: "e.g. 15 September 2026, or “before AFM”", required: true },
      { key: "domain", label: "Do you already own a domain for FOLIO?", type: "text", placeholder: "e.g. foliofilm.com — or “not yet”", required: true },
      { key: "hosting", label: "Where should the finished site live?", type: "select", options: ["Use the existing StudioDown setup", "A new Vercel / Netlify project", "Existing hosting — details to follow", "Not decided yet"], required: true },
      { key: "ongoingUpdates", label: "Who will update the site after launch?", type: "select", options: ["StudioDown handles updates", "The production team needs a simple editor", "A shared workflow", "The site can remain static for now"], required: true },
    ],
  },
  {
    id: "approval",
    stage: "10",
    title: "Final details.",
    subtitle: "Tell us how to keep decisions moving and what we have missed.",
    fields: [
      { key: "decisionMaker", label: "Who has final approval on the site?", type: "text", placeholder: "Name and role", required: true },
      { key: "contactName", label: "Your name", type: "text", placeholder: "", required: true },
      { key: "contactEmail", label: "Email", type: "text", placeholder: "", required: true },
      { key: "contactPhone", label: "Phone (optional)", type: "text", placeholder: "", required: false },
      { key: "anythingElse", label: "Anything else we should know before we design?", type: "textarea", placeholder: "Constraints, ideas, non-negotiables, inspiration, or questions. This is the space for anything the form has not captured.", required: false },
    ],
  },
];

export default STEPS;
