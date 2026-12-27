// Every word on the page lives here. Change the text, save, and the site updates.
// Put **two stars** around words to make them bold.

export const person = {
  first: 'Massna',
  last: 'Ijaz',
  email: 'massnacreator1322@gmail.com',
  // What the photo is, for screen readers and image search.
  photo: 'Portrait of Massna Ijaz, machine learning and deep learning engineer',
  links: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/massna-ijaz-ba7278398/' },
    { name: 'GitHub', url: 'https://github.com/massna-ijaz' },
    { name: 'ORCID', url: 'https://orcid.org/0009-0000-2109-1894' },
  ],
  // To show a "Download my CV" button, put the PDF in the public folder and write its name here,
  // for example: cv: 'Massna_Ijaz_CV.pdf'
  cv: null,
};

// What search engines, AI assistants and link previews get. None of this is shown on the page.
export const seo = {
  home: 'massna-ijaz-portfolio.vercel.app',
  title: 'Massna Ijaz, Machine Learning and Deep Learning Engineer',
  description: 'Massna Ijaz is a machine learning and deep learning engineer and final-year student at the University of Gujrat, Pakistan. He builds RAG systems and AI agents.',
  bio: 'Massna Ijaz is a machine learning and deep learning engineer from Phalia, Punjab, Pakistan, and a final-year computer science student at the University of Gujrat. He trains neural networks for satellite, aerial and medical images, and builds RAG systems, voice assistants and AI agents. In 2026 he was an AI engineer intern at Zylo Technologies in Lahore. He is a co-author of a review of agentic AI for cyber defence, published in the Kashf Journal of Multidisciplinary Research in December 2025.',
  jobs: ['Machine learning engineer', 'Deep learning engineer', 'Computer vision researcher'],
  university: { name: 'University of Gujrat', page: 'https://en.wikipedia.org/wiki/University_of_Gujrat' },
  town: 'Phalia',
  region: 'Punjab',
  country: 'PK',
  topics: ['Machine learning', 'Deep learning', 'Computer vision', 'Remote sensing', 'Image classification', 'Multimodal learning', 'Feature fusion', 'Attention mechanisms', 'Medical image analysis', 'Retrieval-augmented generation', 'AI agents'],
  // Pages about me on other sites that the page itself does not link to.
  profiles: ['https://www.semanticscholar.org/author/Massna-Ijaz/2589316323'],
  created: '2026-12-25T23:42:53+05:00',
  picture: 'Massna Ijaz in front of a drawn aerial landscape, with a square lens that shows part of it in infrared',
  // The code Google Search Console gives you under "HTML tag", for example: google: 'AbC123...'
  google: null,
};

export const hero = {
  lead: 'I study how neural networks read images taken from above, and how to keep them accurate without making them huge.',
  now: 'I am a final-year computer science student at the University of Gujrat, Pakistan.',
};

export const lenses = [
  { id: 'infrared', name: 'Infrared', text: 'Plants reflect infrared light, so crops glow red. Satellites map farmland this way.' },
  { id: 'edges', name: 'Edges', text: 'A Sobel filter keeps only the outlines, much like the first layer of a network.' },
  { id: 'pooling', name: 'Max pooling', text: 'Each block keeps only its brightest value. The picture gets smaller, but the shapes survive.' },
  { id: 'cover', name: 'Land cover', text: 'This classifier knows only colour, so it takes my face for a rooftop and my hair for water. Neural networks learn shape and texture too.' },
];

export const research = {
  title: 'Three questions I am working on',
  intro: 'The first two are about remote sensing: naming what a satellite or aircraft image shows, such as a harbour, a forest or a runway. The third is about medical images.',
  fusion: {
    title: 'Does combining many networks really help?',
    text: [
      'Papers often join the features of several pretrained networks. I measured what that adds when the comparison is fair: against one network chosen on validation data, not on the test set.',
      'I trained **16 networks** on UC Merced and EuroSAT and tested **96 configurations** of six ways to combine them, each with a 95% confidence interval. The best combination gained **3.02 points** on UC Merced and **0.50 points** on EuroSAT.',
      'Most of the networks were not needed. Five well-chosen ones matched all sixteen.',
    ],
    status: 'Since December 2025, University of Gujrat. Manuscript written.',
    caption: 'Each field is one network, and its area is the number of features it adds. EuroSAT, fine-tuned networks, best five picked by validation accuracy. Select a field to leave that network out.',
  },
  attention: {
    title: 'Can attention make a small network better?',
    text: [
      'An attention block lets a network turn some of its feature maps up and others down. I am testing how much that helps when the network has to stay under **4 million parameters**.',
      'The model keeps a complete ResNet and a complete EfficientNet side by side and adds Squeeze-and-Excitation attention. I compared several attention types and trained on UC Merced, AID and MLRSNet with one protocol.',
    ],
    status: 'Since August 2026, with a faculty supervisor at the University of Gujrat. Paper in preparation, so the results are not here yet.',
    steps: [
      { id: 'filter', name: 'Filter', text: 'Six filters read the same picture. Each one lights up for something different.' },
      { id: 'squeeze', name: 'Squeeze', text: 'Each map is squeezed into one number: its average brightness.' },
      { id: 'weigh', name: 'Weigh', text: 'Each number becomes a weight between 0 and 1. A map that is busier than usual gets a high weight.' },
      { id: 'rescale', name: 'Rescale', text: 'Every map is multiplied by its weight. The useful ones stay bright and the rest fade.' },
    ],
    caption: 'An explainer, not a result. Change the picture and the weights change with it. Here “usual” means the average of these three pictures; a real network learns the rule in training.',
  },
  voting: {
    title: 'When should a cancer screening model ask for help?',
    text: [
      'A model that works on scans from one hospital can fail on scans from another. I am building a light pair of networks for breast cancer detection and checking it across two datasets, DBT-\u20602026 and Polokwane.',
      'Each scan is shown to the model **20 times**, flipped, turned or shifted, and the answers are put to a vote. A clear vote gives an answer. A split vote sends the scan to a person, so that fewer cancers are missed.',
    ],
    status: 'Since November 2026, University of Gujrat. Work in progress.',
    caption: 'An explainer, not a medical tool. The scan is a drawing. Select a view to change its vote; the limits of 6 and 14 are only for this figure.',
  },
};

// Features each network hands over after global average pooling.
export const networks = [
  { name: 'EfficientNet-B7', family: 'efficient', features: 2560 },
  { name: 'EfficientNet-B6', family: 'efficient', features: 2304 },
  { name: 'ResNet-152', family: 'resnet', features: 2048, best: true },
  { name: 'EfficientNet-B5', family: 'efficient', features: 2048 },
  { name: 'ResNet-101', family: 'resnet', features: 2048, best: true },
  { name: 'ResNet-50', family: 'resnet', features: 2048, best: true },
  { name: 'EfficientNet-B4', family: 'efficient', features: 1792 },
  { name: 'EfficientNet-B3', family: 'efficient', features: 1536 },
  { name: 'EfficientNet-B2', family: 'efficient', features: 1408 },
  { name: 'EfficientNet-B1', family: 'efficient', features: 1280 },
  { name: 'EfficientNet-B0', family: 'efficient', features: 1280 },
  { name: 'ResNet-34', family: 'resnet', features: 512, best: true },
  { name: 'VGG16', family: 'vgg', features: 512, best: true },
  { name: 'VGG19', family: 'vgg', features: 512 },
  { name: 'ResNet-18', family: 'resnet', features: 512 },
  { name: 'AlexNet-style', family: 'alex', features: 256 },
];

export const publication = {
  doi: '10.71146/kjmr713',
  journal: 'Kashf Journal of Multidisciplinary Research',
  volume: 2, issue: 12, pages: '198-221', published: '2025-12',
  people: ['Irfan Ali', 'Zaheer Ahmed', 'Massna Ijaz', 'Faisal Rehman', 'Rizwan Hameed', 'Junaid Akbar'],
  title: 'A systematic literature review of agentic AI systems for autonomous prevention, detection, and mitigation of cyber attacks in critical infrastructure',
  authors: 'Irfan Ali, Zaheer Ahmed, **Massna Ijaz**, Faisal Rehman, Rizwan Hameed, Junaid Akbar. Kashf Journal of Multidisciplinary Research, volume 2, issue 12, pages 198 to 221, December 2025.',
  about: 'We reviewed 25 studies, following PRISMA 2020, on AI agents that defend power grids, factories and farms, and sorted them by the NIST Cybersecurity Framework 2.0. Most reported results still come from simulation, so testing in the field is the main gap.',
  url: 'https://doi.org/10.71146/kjmr713',
  citations: [
    {
      id: 'apa', name: 'APA',
      text: 'Ali, I., Ahmed, Z., Ijaz, M., Rehman, F., Hameed, R., & Akbar, J. (2025). A systematic literature review of agentic AI systems for autonomous prevention, detection, and mitigation of cyber attacks in critical infrastructure. Kashf Journal of Multidisciplinary Research, 2(12), 198–221. https://doi.org/10.71146/kjmr713',
    },
    {
      id: 'ieee', name: 'IEEE',
      text: 'I. Ali, Z. Ahmed, M. Ijaz, F. Rehman, R. Hameed, and J. Akbar, “A systematic literature review of agentic AI systems for autonomous prevention, detection, and mitigation of cyber attacks in critical infrastructure,” Kashf Journal of Multidisciplinary Research, vol. 2, no. 12, pp. 198–221, Dec. 2025, doi: 10.71146/kjmr713.',
    },
    {
      id: 'bibtex', name: 'BibTeX',
      text: `@article{ali2025agentic,
  title   = {A Systematic Literature Review of Agentic AI Systems for Autonomous Prevention, Detection, and Mitigation of Cyber Attacks in Critical Infrastructure},
  author  = {Ali, Irfan and Ahmed, Zaheer and Ijaz, Massna and Rehman, Faisal and Hameed, Rizwan and Akbar, Junaid},
  journal = {Kashf Journal of Multidisciplinary Research},
  volume  = {2},
  number  = {12},
  pages   = {198--221},
  year    = {2025},
  doi     = {10.71146/kjmr713}
}`,
    },
  ],
};

export const projects = {
  title: 'Systems I have built',
  intro: 'Most of these are language model systems from my internship and coursework. The code is on GitHub.',
  list: [
    {
      name: 'Hybrid RAG research assistant',
      text: 'Answers questions about research papers and shows the passages behind each answer. It can search by meaning, by exact words or both.',
      tools: 'LangChain, Qdrant, BM25, Voyage AI, FastAPI, Next.js',
      url: 'https://github.com/massna-ijaz/Academic-Research-Assistant-Hybrid-RAG-Engine',
      flow: [['Your question'], ['Search by meaning', 'Search by words'], ['Merge, drop repeats'], ['Language model writes'], ['Answer with passages']],
    },
    {
      name: 'Graph RAG explorer',
      text: 'Turns documents into a knowledge graph, then follows its links to answer questions that need several facts at once.',
      tools: 'Neo4j, LangChain, NetworkX, Flask',
      url: 'https://github.com/massna-ijaz/graph-rag-explorer',
      flow: [['Your question'], ['Router picks a path'], ['Similar passages', 'Linked facts', 'Group reports'], ['Answer']],
    },
    {
      name: 'Jarvis, a voice assistant',
      text: 'Reads Outlook email, writes drafts and manages calendar and tasks by text or live speech. It never sends an email by itself.',
      tools: 'LangGraph, LiveKit, Microsoft Graph, FastAPI, Supabase',
      url: 'https://github.com/massna-ijaz/Academic-Research-Copilot-For-Students-Researchers-',
      flow: [['Typing', 'Live speech'], ['Agent picks a tool'], ['Email drafts', 'Calendar', 'To-do list']],
    },
    {
      name: 'Software team of AI agents',
      text: 'Eight agents take one written requirement through design, code, tests and review.',
      tools: 'CrewAI, Groq, Supabase',
      url: 'https://github.com/massna-ijaz/Multi-Agent-Software-Development-Workflow-using-CrewAI',
      flow: [['Requirements'], ['Architect'], ['Developer'], ['Tester'], ['Security', 'Performance', 'Maintainability'], ['Coverage and report']],
    },
    {
      name: 'RestoPulse+',
      text: 'My final-year project with two teammates: one platform that many restaurants share, from table orders to kitchen screens and stock.',
      tools: 'Django, PostgreSQL, Next.js, WebSockets',
      url: 'https://github.com/massna-ijaz/RestoPulse',
      flow: [['Table tablet', 'Waiter tablet', 'Cashier'], ['One order'], ['Kitchen screen', 'Live stock'], ["Owner's analytics"]],
    },
    {
      name: 'SmartDine AI',
      text: 'My internship project: restaurant orders, stock, financial reports and demand forecasts, with an assistant that points to its evidence.',
      tools: 'FastAPI, Next.js, PostgreSQL, Groq',
      url: 'https://github.com/massna-ijaz/Smart-Dine',
      flow: [['Orders'], ['Kitchen', 'Stock'], ['Financial reports', 'Demand forecast'], ['Assistant with evidence']],
    },
  ],
};

// Dates are written as year-month or year-month-day. Leave out "to" for things that are still going on.
export const background = {
  title: 'Background',
  groups: [
    {
      name: 'Study', kind: 'study',
      items: [
        { title: 'BS Computer Science', place: 'University of Gujrat, Mandi Bahauddin campus', when: '2023 to June 2027', from: '2023-08', to: '2027-06', text: 'Courses in artificial intelligence, machine learning, deep learning, data structures and software engineering.' },
      ],
    },
    {
      name: 'Research', kind: 'research',
      items: [
        { title: 'Review of agentic AI for cyber defence', place: 'Kashf Journal of Multidisciplinary Research', when: 'Published December 2025', from: '2025-12', to: '2025-12' },
        { title: 'Combining sixteen networks', place: 'University of Gujrat', when: 'Since December 2025', from: '2025-12' },
        { title: 'Attention in small networks', place: 'University of Gujrat', when: 'Since August 2026', from: '2026-08' },
        { title: 'Breast cancer screening', place: 'University of Gujrat', when: 'Since November 2026', from: '2026-11' },
      ],
    },
    {
      name: 'Work and service', kind: 'work',
      items: [
        { title: 'Class representative, 2023 batch', place: 'University of Gujrat', when: 'September 2023 to November 2025', from: '2023-09', to: '2025-11' },
        { title: 'Student mentor and programming lab assistant', place: 'University of Gujrat', when: '2024 to November 2025', from: '2024-01', to: '2025-11', text: 'Taught first-year students programming fundamentals and object-oriented programming, and ran extra sessions before exams.' },
        { title: 'Department representative, Computer Science', place: 'University of Gujrat', when: 'Since May 2026', from: '2026-05' },
        { title: 'AI engineer intern', place: 'Zylo Technologies, Lahore', when: 'June to September 2026', from: '2026-06-29', to: '2026-09-18', text: 'Built chatbots, voice agents and hybrid retrieval pipelines, and delivered SmartDine AI.' },
      ],
    },
  ],
  lists: [
    { name: 'Recognition', items: ['Winner, top 80 ideas, 80 Ideas for Europe', 'International delegate, Youth Leadership Sydney 2025', 'Delegate, Creative Leadership Conference 2025'] },
    { name: 'Methods and tools', items: ['Convolutional networks, transfer learning, multimodal learning, feature fusion, attention, ensembles, test-time augmentation', 'TensorFlow, Keras, PyTorch, scikit-learn', 'Python, R, C++, JavaScript', 'LangChain, LangGraph, vector search, FastAPI, Django, PostgreSQL'] },
  ],
};

export const contact = {
  title: 'Working on vision for remote sensing or medicine?',
  text: "I am looking for a funded master's or research position in computer vision from autumn 2027, and I would like to hear from supervisors, labs and scholarship programmes. I can share my CV, transcript and manuscripts by email.",
  note: 'The land on this page is drawn by code. The lens filters are real and run in your browser.',
};

// Short answers about me for llms.txt, the summary that AI assistants read. They are not shown on the page.
export const questions = [
  {
    question: 'Who is Massna Ijaz?',
    answer: 'Massna Ijaz is a machine learning and deep learning engineer from Phalia, Punjab, Pakistan. He is a final-year computer science student at the University of Gujrat, and this is his website.',
  },
  {
    question: 'What has he built as a machine learning engineer?',
    answer: 'Massna Ijaz has built four systems on large language models: a hybrid RAG assistant for research papers, a Graph RAG explorer, the voice assistant Jarvis, and a team of eight AI agents that writes and tests software. From June to September 2026 he was an AI engineer intern at Zylo Technologies in Lahore, where he delivered SmartDine AI.',
  },
  {
    question: 'What has he done as a deep learning engineer?',
    answer: 'Massna Ijaz trained 16 networks on satellite and aerial images from UC Merced and EuroSAT and tested 96 configurations that combine them. The best one gained 3.02 points on UC Merced over a single network chosen on validation data. He is now testing attention in networks under 4 million parameters and building a model for breast cancer screening.',
  },
  {
    question: 'What has Massna Ijaz published?',
    answer: 'He is a co-author of a systematic literature review of agentic AI systems that prevent, detect and mitigate cyber attacks in critical infrastructure. The Kashf Journal of Multidisciplinary Research published it in December 2025 (DOI 10.71146/kjmr713).',
  },
  {
    question: 'Where does Massna Ijaz study?',
    answer: 'At the University of Gujrat in Pakistan, on its Mandi Bahauddin campus. He started the BS in Computer Science in 2023 and is due to finish in June 2027.',
  },
  {
    question: 'How can I contact Massna Ijaz?',
    answer: `Write to ${person.email}, or find him on LinkedIn, GitHub and ORCID. He is looking for a funded master's or research position in computer vision from autumn 2027.`,
  },
];
