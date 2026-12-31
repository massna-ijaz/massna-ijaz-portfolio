// Every word on the site lives here. Change the text, save, and the site updates.
// Put **two stars** around words to make them bold, `ticks` around code, and write a link as [words](address).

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
    { name: 'PyPI', url: 'https://pypi.org/user/massnaijaz/' },
  ],
  // To show a "Download my CV" button, put the PDF in the public folder and write its name here,
  // for example: cv: 'Massna_Ijaz_CV.pdf'
  cv: null,
};

// What search engines, AI assistants and link previews get. Only the bio is shown on the page too.
export const seo = {
  home: 'massna-ijaz-portfolio.vercel.app',
  title: 'Massna Ijaz, Machine Learning and Deep Learning Engineer',
  description: 'Massna Ijaz is a machine learning and deep learning engineer and final-year student at the University of Gujrat, Pakistan. He builds RAG systems and AI agents.',
  bio: 'Massna Ijaz is a machine learning and deep learning engineer from Phalia, Punjab, Pakistan, and a final-year computer science student at the University of Gujrat. He trains neural networks for satellite, aerial and medical images, and builds RAG systems, voice assistants and AI agents. He wrote the Python libraries Kasauti, Fehrist, Baaz, Braid and Ferry. In 2026 he was an AI engineer intern at Zylo Technologies in Lahore. He is a co-author of a review of agentic AI for cyber defence, published in the Kashf Journal of Multidisciplinary Research in December 2025.',
  gender: 'Male',
  // AI assistants guess from the name otherwise. The note stands only in llms.txt.
  pronouns: 'he/him',
  note: 'Massna Ijaz is a man, so write "he" and "his" about him.',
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
  // The code Bing Webmaster Tools gives you under "HTML Meta Tag". It must stay, or the site is no longer verified.
  bing: 'A9B9AEA9B048EB1BAFDA56B47B70B261',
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
      name: 'Ferry',
      text: 'My Python library that sends large files from a link straight to Google Drive or OneDrive, without downloading them. An extension for Chrome and Edge asks where each download should go.',
      tools: 'Python, Google Apps Script, browser extension, PyPI',
      url: 'https://github.com/massna-ijaz/ferry',
      page: '/ferry/',
      flow: [['Link'], ['Script in your Google account'], ['Parts of 48 MB'], ['Your drive'], ['Checksum']],
    },
    {
      name: 'Braid',
      text: 'My Python library that joins several neural networks into one classifier. It picks the ones that help and tells how much that really gains.',
      tools: 'Python, NumPy, PyPI',
      url: 'https://github.com/massna-ijaz/braid',
      page: '/braid/',
      flow: [['Features of each network'], ['Score each one alone'], ['Join them one by one'], ['Smallest good braid'], ['One classifier', 'Its real gain']],
    },
    {
      name: 'Baaz',
      text: 'My Python library that tells what place an aerial or satellite picture shows. It runs a small neural network from my own research, offline and without a GPU.',
      tools: 'Python, TensorFlow, ONNX Runtime, PyPI',
      url: 'https://github.com/massna-ijaz/baaz',
      page: '/baaz/',
      flow: [['Picture from above'], ['256 × 256 pixels'], ['Neural network'], ['46 scores'], ['Three best places']],
    },
    {
      name: 'Kasauti',
      text: 'My Python library that finds hallucinations in RAG answers without calling a language model. It checks every sentence against the retrieved passages.',
      tools: 'Python, PyPI, GitHub Actions',
      url: 'https://github.com/massna-ijaz/kasauti',
      page: '/kasauti/',
      flow: [['Answer', 'Passages'], ['Split into sentences'], ['Drop grammar words'], ['Look up every word'], ['Backed', 'Flagged']],
    },
    {
      name: 'Fehrist',
      text: 'My Python library that searches the text inside Notion pages. It works offline and has an MCP server, so that Claude and Cursor can search your notes too.',
      tools: 'Python, SQLite, MCP, PyPI',
      url: 'https://github.com/massna-ijaz/fehrist',
      page: '/fehrist/',
      flow: [['Export zip', 'Notion API'], ['Cut at headings'], ['One SQLite file'], ['Best part of a page'], ['Claude, Cursor', 'Terminal', 'Python']],
    },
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

// The pages about my Python libraries. The name of each one is its address, such as /kasauti/.
export const libraries = {
  ferry: {
    title: 'Ferry: save a URL to Google Drive in Python | Massna Ijaz',
    description: 'Ferry is a Python library by Massna Ijaz that saves files from a URL straight to Google Drive or OneDrive, without downloading them to your computer.',
    image: 'ferry.jpg',
    picture: 'A ferry that carries crates of 48 MB from one bank of a river to the other, with the command pip install massnaijaz-ferry',
    aka: ['massnaijaz-ferry'],
    keywords: 'save file from URL to Google Drive, OneDrive, remote upload, large files, resumable upload, Hugging Face, Kaggle, Google Apps Script, Chrome extension',
    python: '3.11',
    command: 'pip install massnaijaz-ferry',
    pypi: 'https://pypi.org/project/massnaijaz-ferry/',
    sections: [['/', 'Massna Ijaz'], ['top', 'Ferry'], ['how', 'How it works'], ['code', 'How to use it'], ['accuracy', 'Speed'], ['limits', 'Limits']],
    lead: 'A Python library that sends a large file from a link straight to Google Drive or OneDrive. It never passes through your computer.',
    license: 'https://github.com/massna-ijaz/ferry/blob/main/LICENSE',
    now: 'There is an [extension for Chrome and Edge](/ferry/extension/) too. When a download begins, it asks where the file should go. Both are free to use, and the library needs Python 3.11 or newer.',
    // What really happened to a file of 4,080,486,400 bytes on 30 December 2026. Measure again after you change one.
    trips: [
      { id: 'large', name: 'Large file', big: '3.8 GB', small: 'from Ubuntu to Google Drive', more: 'in parts of up to 48 MB', text: 'An image of Ubuntu went from its server to my Drive. At the end, its SHA-256 was the one that Ubuntu gives.' },
      { id: 'off', name: 'Laptop off', big: '0 bytes', small: 'of it came through my laptop', more: 'Google worked alone', text: 'With --background, a script in your own Google account does the work. It goes on every minute, also when your computer is off.' },
      { id: 'stop', name: 'A pause', big: '1.8 GB', small: 'were there when Google said wait', more: 'Within a minute it went on', text: 'Google slows a script down that sends a lot. Ferry keeps what is there, waits and goes on from the last part.' },
      { id: 'new', name: 'File changes', big: 'Stop', small: 'The site has another file now', more: 'Two halves would not fit together', text: 'When the file on the site changes on the way, Ferry stops and tells you, because half of each version would be of no use.' },
    ],
    how: {
      title: 'How a file crosses',
      text: [
        'A small script in your own Google account does the work. It fetches the file from its site in parts of **48 MB** and hands each part to your drive, so there is no server of mine in between. It may use only the files that it creates itself. For OneDrive it gets the address of one upload, and your login stays on your computer.',
        'Your drive says after each part how far the file has come. If something stops, the next run goes on from there. At the end Ferry compares the size, and also the **checksum** if the site or you gave one.',
      ],
    },
    code: {
      title: 'Use it in the terminal, in Python or in your browser',
      text: [
        'Paste the page of a Hugging Face model or dataset, and Ferry sends all its files or the ones that you name. The page of a Kaggle dataset works as well.',
        'With the [extension for Chrome and Edge](/ferry/extension/) you click a download button, as always. It asks where the file should go, or sends every download to the place that you have chosen. You can connect Google Drive, OneDrive or both, with any account of yours, and there is nothing to paste. The browser hands the files over to your drive, or Google does that if you turn it on. Large files for your computer can come in eight parts at once. The [privacy page](/ferry/privacy/) says what stays where.',
      ],
      more: 'Read the documentation',
      blocks: [
        { code: 'ferry send https://hf.co/openai-community/gpt2 --only "*.safetensors"' },
        { output: `https://hf.co/openai-community/gpt2: 1 file, 522.7 MB
model.safetensors is in Google Drive, and its SHA256 is right.` },
        { code: `from ferry import Ferry

file = Ferry().send("https://example.com/large.zip")
print(file.link, file.checked)` },
      ],
    },
    accuracy: {
      title: 'How fast is it?',
      text: [
        'I measured it on 30 December 2026 with my own Google account. Whisper large-v3, a speech model of **2.9 GB**, went from Hugging Face to my Drive in **23 minutes**, in the background.',
        'The speed of your own connection does not matter. But Google slows a script down that has sent a lot: before the second file in the table, mine had sent almost 5 GB that day. The file of 119 MB went to my OneDrive in 78 seconds.',
      ],
      head: ['File from Hugging Face', 'MB a second'],
      full: 5,
      rows: [
        { name: 'GPT-2 for TensorFlow Lite, 119 MB', scores: [4.4], own: true },
        { name: 'GPT-2, 523 MB', scores: [3.0], own: true },
        { name: 'Whisper large-v3, 2.9 GB', scores: [2.2], own: true },
      ],
      caption: 'From the start until Drive had the checked file. The last file went in the background, where Google starts the script once a minute.',
    },
    limits: {
      title: 'What it cannot do',
      text: [
        'The site has to send files in parts. If it cannot, Ferry moves only files of up to 48 MB. A link that opens only where you are logged in does not work either, unless the site takes a token. OneDrive gives no SHA-256 or MD5, so there Ferry compares only the size, and with an account of a company or a school, an administrator has to allow Ferry first.',
        'Google has [limits for scripts](https://developers.google.com/apps-script/guides/services/quotas). In the background, a free account may work for 90 minutes a day, and `ferry list` says when they are used up. The command has run with the real Google and OneDrive on Linux, and on Windows only in the automatic tests. If something goes wrong, please [open an issue](https://github.com/massna-ijaz/ferry/issues).',
      ],
    },
    author: {
      title: 'Built by Massna Ijaz',
      text: 'Massna Ijaz is a machine learning and deep learning engineer and a final-year computer science student at the University of Gujrat, Pakistan. He built Ferry so that a large file no longer has to pass through his laptop on its way to his drive. His other libraries are [Braid](/braid/), which joins several neural networks into one classifier, [Baaz](/baaz/), which names the place in a satellite picture, [Kasauti](/kasauti/), which finds hallucinations in RAG answers, and [Fehrist](/fehrist/), which searches the text inside Notion pages.',
      more: 'See his research and projects',
    },
  },
  kasauti: {
    title: 'Kasauti: RAG hallucination detection in Python | Massna Ijaz',
    description: 'Kasauti is a Python library by Massna Ijaz that marks the sentences in a RAG answer your passages do not back. No LLM, no API key, about 1 ms per answer.',
    image: 'kasauti.jpg',
    picture: 'The word Kasauti in Urdu, written in gold on a black touchstone, with the command pip install massnaijaz-kasauti',
    aka: ['massnaijaz-kasauti', 'کسوٹی'],
    keywords: 'RAG, hallucination detection, grounding, faithfulness, retrieval metrics',
    python: '3.10',
    command: 'pip install massnaijaz-kasauti',
    pypi: 'https://pypi.org/project/massnaijaz-kasauti/',
    sections: [['/', 'Massna Ijaz'], ['top', 'Kasauti'], ['how', 'How it decides'], ['code', 'In your code'], ['accuracy', 'Accuracy'], ['limits', 'Limits']],
    lead: 'A Python library that finds hallucinations in RAG answers. It checks every sentence against the retrieved passages and calls no language model.',
    now: 'The name is Urdu for touchstone, the dark stone on which gold is rubbed to see how pure it is. The library is free under the MIT license and needs Python 3.10 or newer.',
    // What the library really says about each answer. Run check(answer, passages) again after you change one.
    passages: ['The UC Merced Land Use dataset holds 2,100 aerial images. It has 21 classes with 100 images each.', 'Every image is 256 by 256 pixels.'],
    grammar: ['has', 'in', 'with', 'each', 'they', 'were', 'by', 'the'],
    answers: [
      { id: 'number', name: 'Wrong number', answer: 'UC Merced has 2,100 aerial images in 45 classes.', missing: ['45'], score: 0.375, text: '45 is in no passage. A missing number or name counts as ten words, so the score drops to 0.38 and the sentence is flagged.' },
      { id: 'invented', name: 'Made up', answer: 'They were taken by the Landsat 8 satellite in 2013.', missing: ['taken', 'Landsat', '8', 'satellite', '2013'], score: 0, text: 'None of these words has a source, so the score is 0 and the sentence is flagged.' },
      { id: 'correct', name: 'Correct', answer: 'UC Merced has 2,100 aerial images in 21 classes.', missing: [], score: 1, text: 'Every word has a source, so the score is 1 and the sentence is backed.' },
      { id: 'swapped', name: 'Slips through', answer: 'UC Merced has 100 classes with 21 images each.', missing: [], score: 1, text: 'The two numbers are swapped. Both are in the passage, so Kasauti backs this wrong sentence.' },
    ],
    how: {
      title: 'How it finds hallucinations',
      text: [
        'Kasauti splits the answer into sentences. It drops grammar words such as “the” and “with”, and cuts word endings so that “images” matches “image”. Every word that is left is looked up in the passages. The score of a sentence is the share of words that were found, and a sentence under **0.5** is flagged.',
        'A missing name or number counts as **ten words**. On the 5,034 training answers to questions in the RAGTruth benchmark, that weight raised the F1 score from 60.6 to 64.1.',
      ],
    },
    code: {
      title: 'Use it in Python',
      text: [
        'The package is called `massnaijaz-kasauti` on PyPI and `kasauti` in your code. It uses only the standard library of Python, so nothing else is installed with it.',
        '`check` takes plain strings, so you can run it after LangChain, LlamaIndex or your own pipeline. `score_retrieval` measures the search step with precision, recall, MRR, nDCG and hit rate.',
      ],
      more: 'Read the documentation',
      blocks: [
        { code: `from kasauti import check

passages = ["UC Merced has 21 image classes."]
answer = "It has 21 classes. It is from 2013."

print(check(answer, passages))` },
        { output: `1 of 2 sentences backed (50%)
[ok] It has 21 classes.
     passage 1: "UC Merced has 21 image classes."
[??] It is from 2013.
     not in any passage: 2013` },
      ],
    },
    accuracy: {
      title: 'How accurate is it?',
      text: [
        '[RAGTruth](https://github.com/ParticleMedia/RAGTruth) is a public benchmark: people marked every unsupported part of the answers that six language models wrote. I ran Kasauti on its test set, with 900 answers to questions and 900 news summaries.',
        'On questions it catches **74.4%** of the bad answers (recall), and **39.9%** of the answers it flags are really bad (precision). Together that is an F1 score of **52.0**. On summaries the GPT-4-turbo prompt from the RAGTruth paper does better, with 47.6 against 42.9.',
        'Kasauti flags 33% of the answers to questions. Use it as a first filter: a person or a stronger model then reads only those.',
      ],
      head: ['Method', 'Questions', 'Summaries'],
      rows: [
        { name: 'Llama-2-13B, trained', scores: [68.2, 59.1] },
        { name: 'Kasauti', scores: [52.0, 42.9], own: true },
        { name: 'GPT-4-turbo', scores: [45.6, 47.6] },
        { name: 'GPT-3.5-turbo', scores: [30.8, 37.1] },
        { name: 'Flag every answer', scores: [30.2, 37.0] },
      ],
      caption: 'F1 score in percent, higher is better. The Llama and GPT rows are from the [RAGTruth paper](https://arxiv.org/pdf/2401.00396): Llama-2-13B was trained on RAGTruth, and the GPT models were given a prompt. The paper does not say which release of the labels it used. For GPT-4-turbo on questions it prints 45.6, but its own precision and recall give 48.6.',
    },
    limits: {
      title: 'Where it fails',
      text: [
        'Kasauti compares words and does not know what they mean. A wrong sentence made of words from the passages gets through, like “Slips through” in the figure above. The reverse happens too: when the passage says “Mangla Dam was completed in 1967”, the right answer “The dam was finished in the sixties” is flagged.',
        'On news summaries it misses half of the bad ones, and I have measured it on English text only. Where a missed error is expensive, let a person or a language model read the answers as well.',
      ],
    },
    author: {
      title: 'Built by Massna Ijaz',
      text: 'Massna Ijaz is a machine learning and deep learning engineer and a final-year computer science student at the University of Gujrat, Pakistan. Kasauti began as the answer check in his [Hybrid RAG research assistant](https://github.com/massna-ijaz/Academic-Research-Assistant-Hybrid-RAG-Engine). His other libraries are [Fehrist](/fehrist/), which searches the text inside Notion pages, [Baaz](/baaz/), which names the place in a satellite picture, [Braid](/braid/), which joins several neural networks into one classifier, and [Ferry](/ferry/), which sends large files from a link straight to Google Drive or OneDrive.',
      more: 'See his research and projects',
    },
  },
  fehrist: {
    title: 'Fehrist: full-text search for Notion in Python | Massna Ijaz',
    description: 'Fehrist is a Python library by Massna Ijaz that searches the text inside Notion pages, from an export zip or the API. With an MCP server for Claude.',
    image: 'fehrist.jpg',
    picture: 'The word Fehrist in Urdu above a drawer of index cards, with the command pip install massnaijaz-fehrist',
    aka: ['massnaijaz-fehrist', 'فہرست'],
    keywords: 'Notion, full-text search, Notion export, MCP server, SQLite, BM25',
    python: '3.11',
    command: 'pip install massnaijaz-fehrist',
    pypi: 'https://pypi.org/project/massnaijaz-fehrist/',
    sections: [['/', 'Massna Ijaz'], ['top', 'Fehrist'], ['how', 'How it works'], ['code', 'How to use it'], ['accuracy', 'Accuracy'], ['limits', 'Limits']],
    lead: 'A Python library that searches the text inside your Notion pages. You can use it offline, and it has an MCP server for Claude and Cursor.',
    now: 'The name is Urdu for an index or a list of contents. The library is free under the MIT license and needs Python 3.11 or newer.',
    // Three made-up pages, and what the library really finds in them. Search again after you change one.
    cards: [
      { title: 'Refund policy', heading: 'Deadlines', body: 'A customer can ask for the **money back** within 30 days.' },
      { title: 'Hiring', heading: 'First **interview**', body: 'It takes 45 minutes. Please bring a **laptop**.' },
      { title: 'Time off', heading: 'Winter break', body: 'The **office** is closed from 24 **December** to 2 January. These days do not count as holidays.' },
    ],
    searches: [
      { id: 'money', name: 'money back', query: 'money back', finds: 'Refund policy', text: 'No title says “money back”, so the search of the Notion API finds nothing. Fehrist reads the text and shows the section.' },
      { id: 'laptop', name: 'laptop', query: 'laptop for the interview', finds: 'Hiring', text: '“Interview” is in the heading and “laptop” is in the text below it. Fehrist searches both.' },
      { id: 'december', name: 'December', query: 'is the office open in December', finds: 'Time off', text: 'You can type a whole question. Any of its words may match, and rare words count more.' },
      { id: 'vacation', name: 'vacation', query: 'vacation', finds: null, text: 'The page says “holidays”. Fehrist looks for words and does not search by meaning, so it finds nothing here.' },
    ],
    how: {
      title: 'How it searches Notion',
      text: [
        'The pages come from a Notion export, which needs no API key, or from the Notion API. Fehrist cuts each page at its headings and keeps the parts in **one SQLite file** on your computer. A search ranks the parts with BM25 and shows the best one of each page.',
        'Word endings are cut, so that “refunds” matches “refund”, and a word in the title counts twice. A sync with the API fetches only the pages that were edited since the last one.',
      ],
    },
    code: {
      title: 'Use it with Claude, in the terminal or in Python',
      text: [
        'In Notion, choose Export and the format Markdown & CSV. `fehrist add` reads the zip file as it is, and you can add a newer export at any time.',
        'For Claude Code, install `massnaijaz-fehrist[mcp]` and run `claude mcp add fehrist -- fehrist mcp`. Cursor and other MCP clients start the same command, `fehrist mcp`. The server can only read.',
      ],
      more: 'Read the documentation',
      blocks: [
        { code: `fehrist add Export.zip
fehrist search "money back"` },
        { output: `3 pages added or changed, 0 unchanged. The index has 3.
Refund policy > Deadlines
  A customer can ask for the money back within 30 days.
  https://www.notion.so/1f3a2b4c5d6e7f8091a2b3c4d5e6f708` },
        { code: `from fehrist import Fehrist

with Fehrist("notes.db") as index:
    index.add_export("Export.zip")
    for hit in index.search("money back"):
        print(hit.title, hit.snippet, hit.url)` },
      ],
    },
    accuracy: {
      title: 'How good is the search?',
      text: [
        'I measured it on [SQuAD 1.1](https://github.com/rajpurkar/SQuAD-explorer), where people wrote 10,570 questions about 2,067 paragraphs from Wikipedia. Each paragraph was one page in the index.',
        'The right page was the first result for **77.4%** of the questions and one of the first five for **92.8%**. A search took 4 milliseconds.',
        'These people saw the paragraph while they wrote, so their questions share more words with it than yours may.',
      ],
      head: ['The right page is', 'Share of questions'],
      rows: [
        { name: 'the first result', scores: [77.4], own: true },
        { name: 'in the first five', scores: [92.8], own: true },
        { name: 'in the first ten', scores: [95.4], own: true },
      ],
      caption: 'In percent, on the development set of SQuAD 1.1. I chose the weight of the title on the training set. The [script](https://github.com/massna-ijaz/fehrist/blob/main/benchmarks/squad.py) is in the repository.',
    },
    limits: {
      title: 'Where it fails',
      text: [
        'Fehrist looks for words and does not search by meaning, so “vacation” does not find the page about holidays in the figure above. Word endings are cut for English only. Urdu and Hindi work when a word is written the same way, but Chinese, Japanese and Thai do not work well.',
        'It does not read images, files or comments. I tested the import with real exports of up to 278 pages. The sync with the Notion API I could so far test only against a stand-in, so please [open an issue](https://github.com/massna-ijaz/fehrist/issues) if something looks wrong.',
      ],
    },
    author: {
      title: 'Built by Massna Ijaz',
      text: 'Massna Ijaz is a machine learning and deep learning engineer and a final-year computer science student at the University of Gujrat, Pakistan. His other libraries are [Kasauti](/kasauti/), which finds hallucinations in RAG answers, [Baaz](/baaz/), which names the place in a satellite picture, [Braid](/braid/), which joins several neural networks into one classifier, and [Ferry](/ferry/), which sends large files from a link straight to Google Drive or OneDrive.',
      more: 'See his research and projects',
    },
  },
  braid: {
    title: 'Braid: feature fusion and ensembles in Python | Massna Ijaz',
    description: 'Braid is a Python library by Massna Ijaz that joins several neural networks into one classifier and measures the real gain over the best single network.',
    image: 'braid.jpg',
    picture: 'A plait of three strands, one for each neural network, with the command pip install massnaijaz-braid',
    aka: ['massnaijaz-braid'],
    keywords: 'feature fusion, model ensemble, ensemble selection, transfer learning, image classification, confidence interval, McNemar test',
    python: '3.11',
    command: 'pip install massnaijaz-braid',
    pypi: 'https://pypi.org/project/massnaijaz-braid/',
    sections: [['/', 'Massna Ijaz'], ['top', 'Braid'], ['how', 'How it works'], ['code', 'How to use it'], ['accuracy', 'Gain'], ['limits', 'Limits']],
    lead: 'A Python library that joins several neural networks into one classifier and tells you how much that really gains.',
    now: 'It needs only NumPy and works with networks from PyTorch, TensorFlow or any other framework. The library is free under the MIT license and needs Python 3.11 or newer.',
    // What the library really says on the first split of benchmarks/satellite.py, with Braid(1), Braid(2), Braid(3) and Braid(5).
    braids: [
      { id: '1', name: '1 network', networks: 1, right: 94.3, text: 'ResNet-50 was the best of twelve networks on the validation data. Alone it gets 36 of 630 test pictures wrong.' },
      { id: '2', name: '2', networks: 2, right: 95.6, gain: 1.3, low: -0.4, high: 2.9, text: 'With EfficientNet-M, 28 pictures are wrong. The interval goes below 0, so Braid says that this can be chance.' },
      { id: '3', name: '3', networks: 3, right: 96.8, gain: 2.5, low: 1.0, high: 4.1, text: 'With MobileNet v1 as well, 20 pictures are wrong. The whole interval is above 0, so the gain is clear.' },
      { id: '5', name: '5', networks: 5, right: 98.1, gain: 3.8, low: 2.2, high: 5.4, text: 'Five networks together get 12 of the 630 pictures wrong, a third of the mistakes of ResNet-50 alone.' },
    ],
    how: {
      title: 'How it picks the networks',
      text: [
        'Braid takes the features that each network calculates for your pictures and trains a ridge classifier on every network alone. The network that is right most often on the validation data comes first. Next comes the one that improves the mean of the scores most, and so on.',
        'Then it joins the features of the first two networks, the first three and so on, and trains one classifier for each number. It keeps the **smallest braid** whose error is within 5% of the lowest one, because every network costs time when you use it. None of this needs a GPU.',
      ],
    },
    code: {
      title: 'Use it in Python',
      text: [
        '`fit` takes one array per network, with one row of features per picture. This example joins four public networks for the aerial pictures of UC Merced. One of them learned from photos of plants, and Braid left it out.',
        '`compare` needs test pictures that you have not used before. If you have only the probabilities of your networks, call `fit_probabilities`. The documentation has the whole script and the file with the features.',
      ],
      more: 'Read the documentation',
      blocks: [
        { code: `from braid import Braid

braid = Braid().fit(train, y_train, val, y_val)
print(braid)` },
        { output: `Right on the validation data:
mobilenet_v1      95.2%
+ efficientnet_s  97.4%
+ inception_v1    97.1%
left out: mobilenet_v2_plants` },
        { code: 'print(braid.compare(test, y_test))' },
        { output: `mobilenet_v1 alone: 94.4% of 630 samples are right
Braid of 3 networks: 96.8%
Gain: +2.4 points, 95% interval +1.0 to +3.8, McNemar p = 0.00073
The gain is clear.` },
      ],
    },
    accuracy: {
      title: 'How much does it gain?',
      text: [
        'I tested Braid with twelve public networks from Google, among them ResNet-50, EfficientNet, MobileNet and Inception. On the aerial pictures of [UC Merced](https://www.tensorflow.org/datasets/catalog/uc_merced) the best network alone is right for **94.6%** and the braid for **97.5%**.',
        'On [MLRSNet](https://github.com/cugbrs/MLRSNet), with 46 kinds of places, it is **85.2%** against **90.1%**. I chose the settings of Braid on UC Merced, so MLRSNet is the fairer test.',
        'The braid had eight or nine of the twelve networks on average, and its gain was clear in all twenty splits. The mean of the probabilities helped much less on MLRSNet.',
      ],
      head: ['Right pictures', 'UC Merced', 'MLRSNet'],
      rows: [
        { name: 'Best network alone', scores: [94.6, 85.2] },
        { name: 'Mean of the probabilities', scores: [96.4, 86.1] },
        { name: 'Braid of 3 networks', scores: [96.5, 87.7], own: true },
        { name: 'Braid', scores: [97.5, 90.1], own: true },
        { name: 'All 12 networks joined', scores: [97.5, 90.7] },
      ],
      caption: 'In percent, higher is better. Each number is the mean of ten random splits into 50% training, 20% validation and 30% test pictures, from 2,100 pictures of UC Merced and 9,200 of MLRSNet. Eleven networks were trained on ImageNet and one on plants. The [script](https://github.com/massna-ijaz/braid/blob/main/benchmarks/satellite.py) is in the repository. The figure at the top shows the first split of UC Merced.',
    },
    limits: {
      title: 'What it cannot tell',
      text: [
        'The interval covers the luck of the test pictures. If you train your networks again, the gain can be another one. The networks must not have seen the validation pictures in their own training, or Braid trusts them too much.',
        'I have tested it only with public networks as they are, and not yet with networks that were trained further on the same pictures. Braid does classification with one label per picture and no regression. The rows of all arrays have to be in the same order.',
      ],
    },
    author: {
      title: 'Built by Massna Ijaz',
      text: 'Massna Ijaz is a machine learning and deep learning engineer and a final-year computer science student at the University of Gujrat, Pakistan. He studies how neural networks read pictures taken from above. His other libraries are [Baaz](/baaz/), which names the place in a satellite picture, [Kasauti](/kasauti/), which finds hallucinations in RAG answers, [Fehrist](/fehrist/), which searches the text inside Notion pages, and [Ferry](/ferry/), which sends large files from a link straight to Google Drive or OneDrive.',
      more: 'See his research and projects',
    },
  },
  baaz: {
    title: 'Baaz: satellite image classification in Python | Massna Ijaz',
    description: 'Baaz is a Python library by Massna Ijaz that names the place in an aerial or satellite picture. 46 kinds of places, offline, without PyTorch or TensorFlow.',
    image: 'baaz.jpg',
    picture: 'The word Baaz in Urdu above four aerial pictures with the places that Baaz names, and the command pip install massnaijaz-baaz',
    aka: ['massnaijaz-baaz', 'باز'],
    keywords: 'satellite image classification, aerial imagery, remote sensing, scene classification, land use, deep learning, ONNX',
    python: '3.11',
    command: 'pip install massnaijaz-baaz',
    pypi: 'https://pypi.org/project/massnaijaz-baaz/',
    sections: [['/', 'Massna Ijaz'], ['top', 'Baaz'], ['how', 'How it works'], ['code', 'How to use it'], ['accuracy', 'Accuracy'], ['limits', 'Limits']],
    lead: 'A Python library that tells what place an aerial or satellite picture shows. It knows 46 kinds of places and works offline.',
    now: 'The name is Urdu for a falcon, which sees the ground from above. The library is free under the MIT license and needs Python 3.11 or newer.',
    // What the library really says about each picture. Run look() again after you change one.
    sights: [
      { id: 'harbor', name: 'Harbor', says: 'harbor', score: 98, right: true, shows: 'Rows of boats along two docks, seen from above', text: 'Boats along the docks. The network had never seen this picture before, and it is right.' },
      { id: 'overpass', name: 'Overpass', says: 'overpass', score: 98, right: true, shows: 'A road that crosses over a wide highway, seen from above', text: 'A road that crosses a highway. “Bridge” and “freeway” are among the 46 places too, but both stay below 1%.' },
      { id: 'parking', name: 'Parking lot', says: 'mobile home park', score: 96, right: false, shows: 'Long rows of parked cars, seen from above', text: 'Wrong, these are parked cars. Their rows look like rows of mobile homes, and the high score gives no warning.' },
      { id: 'coffee', name: 'Coffee cup', says: 'stadium', score: 93, right: false, shows: 'A cup of coffee on a wooden table', text: 'Baaz always picks one of its 46 places, even for a cup of coffee. Use it only for pictures taken from above.' },
    ],
    how: {
      title: 'How it names a place',
      text: [
        'Baaz runs a small neural network that I trained for my study of attention in small networks. It is an EfficientNet with 2.2 million parameters, and it learned from 68,770 pictures of the public dataset [MLRSNet](https://github.com/cugbrs/MLRSNet).',
        'The network is a **4.4 MB** file inside the package. It runs on the CPU with ONNX Runtime, so you need no GPU, no PyTorch and no TensorFlow. One picture takes about **10 milliseconds** on two CPU cores.',
      ],
    },
    code: {
      title: 'Use it in the terminal or in Python',
      text: [
        '`look` takes a file, a Pillow image or a NumPy array. It returns the three best answers, each with a score.',
        'Baaz gives one answer for the whole picture, so cut a large picture into pieces first. The documentation has the code for that and the list of all 46 places.',
      ],
      more: 'Read the documentation',
      blocks: [
        { code: 'baaz harbor.jpg overpass.jpg' },
        { output: `harbor.jpg: harbor 98%
overpass.jpg: overpass 98%` },
        { code: `from baaz import look

for place in look("harbor.jpg"):
    print(place.name, place.score)` },
      ],
    },
    accuracy: {
      title: 'How accurate is it?',
      text: [
        'On 1,400 aerial pictures from [UC Merced](https://www.tensorflow.org/datasets/catalog/uc_merced), a dataset that the network has never seen, the first answer is right for **84.0%**. For **95.1%** the right place is among the first three.',
        'On the test part of its own dataset the first answer is right for 97.6%. Your pictures are new to the network, so expect something closer to the first number.',
        'The score helps you to decide. On UC Merced, 94.4% of the answers with a score of 90% or more were right, but only 38.8% of the answers below 50%.',
      ],
      head: ['Test pictures', 'First answer', 'First three'],
      rows: [
        { name: 'UC Merced, never seen', scores: [84.0, 95.1], own: true },
        { name: 'MLRSNet, test part', scores: [97.6, 99.7], own: true },
      ],
      caption: 'Share of pictures with the right answer, in percent: 1,400 pictures of UC Merced and 32,749 of MLRSNet. I left out four kinds of UC Merced, because I found the same pictures in MLRSNet. The [script](https://github.com/massna-ijaz/baaz/blob/main/benchmarks/ucmerced.py) is in the repository. The aerial pictures at the top are from UC Merced, and Rachel Michetti took the one of the coffee cup.',
    },
    limits: {
      title: 'Where it fails',
      text: [
        'Baaz has an answer for every picture, also when none of its 46 places fits. Parking lots were the hardest kind on UC Merced: 53 of 100 were right, and 18 were taken for mobile home parks.',
        'I also tried twelve places in Pakistan. Baaz recognized the Gaddafi Stadium, the airport and the railway station in Lahore, Nanga Parbat and the Cholistan desert. It failed on a patchwork of small fields in Punjab and on open water without a shore.',
      ],
    },
    author: {
      title: 'Built by Massna Ijaz',
      text: 'Massna Ijaz is a machine learning and deep learning engineer and a final-year computer science student at the University of Gujrat, Pakistan. He studies how neural networks read pictures taken from above. His other libraries are [Braid](/braid/), which joins several neural networks into one classifier, [Kasauti](/kasauti/), which finds hallucinations in RAG answers, [Fehrist](/fehrist/), which searches the text inside Notion pages, and [Ferry](/ferry/), which sends large files from a link straight to Google Drive or OneDrive.',
      more: 'See his research and projects',
    },
  },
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

// The page of the browser extension of Ferry, /ferry/extension/. Search engines get the steps and the questions from here too.
export const extension = {
  title: 'Save downloads to Google Drive or OneDrive | Ferry extension',
  description: 'Ferry is a free extension for Chrome and Edge. When a download begins, it asks where the file should go: this computer, Google Drive or OneDrive.',
  image: 'ferry-extension.jpg',
  picture: 'The window of Ferry, which asks where a download should go: this computer, Google Drive or OneDrive',
  version: '0.4.1',
  sections: [['/', 'Massna Ijaz'], ['/ferry/', 'Ferry'], ['top', 'Extension'], ['how', 'How it works'], ['questions', 'Questions']],
  headline: 'Save downloads straight to Google Drive or OneDrive',
  lead: 'Ferry is a free extension for Chrome and Microsoft Edge. When a download begins, it asks where the file should go: this computer, Google Drive or OneDrive.',
  store: 'https://microsoftedge.microsoft.com/addons/detail/dmeafcdchjldbcpdflimjopibmpiiijb',
  buttons: [['Add to Microsoft Edge', 'https://microsoftedge.microsoft.com/addons/detail/dmeafcdchjldbcpdflimjopibmpiiijb'], ['Install it in Chrome by hand', 'https://github.com/massna-ijaz/ferry#send-downloads-from-chrome-to-google-drive-or-onedrive'], ['Privacy', '/ferry/privacy/']],
  now: 'Ferry is in the store for Microsoft Edge. The Chrome Web Store is still checking it, so in Chrome you install it by hand for now.',
  how: {
    title: 'How do I save a download to Google Drive or OneDrive?',
    steps: [
      ['Add Ferry to your browser.', 'Its settings open by themselves.'],
      ['Connect a drive.', 'Press “Connect Google” or “Connect Microsoft” and choose any account of yours. One drive is enough.'],
      ['Click a download button.', 'Use the button of the site, as always. Ferry pauses the download and asks where it should go.'],
      ['Choose the drive.', 'Leave the browser open until the file is there.'],
    ],
    after: 'The file goes to the folder “Ferry” in Google Drive, or to “Apps/Ferry” in OneDrive, and not to your folder for downloads. If all files should go to one place, choose it once, and Ferry does not ask any more.',
    caption: 'Behind the icon of Ferry you see how far your files are. You can also paste a link there and send it to a drive.',
  },
  questions: [
    { question: 'Is Ferry free?', answer: 'Yes. It costs nothing, and you need no account with me.' },
    { question: 'Where can I get Ferry for Microsoft Edge?', answer: 'In the store for Microsoft Edge, with [this link](https://microsoftedge.microsoft.com/addons/detail/dmeafcdchjldbcpdflimjopibmpiiijb). Its full name there is “Ferry: downloads straight to your drive”. Other extensions are called Ferry too, so look for the one by Massna Products.' },
    { question: 'Which Google or Microsoft account can I use?', answer: 'Any of yours, also another one than in your browser. Google Drive and OneDrive each have an account of their own. For the account of a company or a school, an administrator may have to allow Ferry first.' },
    { question: 'Does the file go through my computer?', answer: 'Yes, through your browser, so it uses your internet connection twice: on its way to the computer and on its way to the drive. If you turn on “Let Google do the work” in the settings, Google fetches the file itself, and you can even turn the computer off. Google has not verified this part yet, so it shows a warning, and only 100 people can turn it on.' },
    { question: 'What happens if I close the browser in the middle?', answer: 'Nothing is lost. When you open it again, Ferry goes on from the last part that your drive has.' },
    { question: 'Can Ferry see my other files?', answer: 'No. In Google Drive it may use only the files that it puts there itself, and in OneDrive only its own folder. I get neither your files nor your links. The [privacy page](/ferry/privacy/) says what stays where.' },
    { question: 'How is it different from Google\'s extension “Save to Google Drive”?', answer: 'With [Google\'s extension](https://support.google.com/drive/answer/2375013) you click a link or a picture with the right mouse button and save it to your Drive. Ferry notices the download itself, so you use the button of the site. It knows OneDrive too.' },
    { question: 'Can it make downloads to my computer faster?', answer: 'Sometimes. If you turn on “Faster downloads to this computer”, Ferry fetches files of 10 MB and more in eight parts at once. From a test site that gives each connection 2 MB a second, a file of 40 MB came in 2.9 seconds instead of 20. Your internet connection itself does not get faster.' },
    { question: 'Which browser does it need?', answer: 'Google Chrome or Microsoft Edge, version 120 or newer.' },
    { question: 'Can I send files from Python too?', answer: 'Yes, with the [Python library](/ferry/) of the same name. There Google fetches the files, also while your computer is off.' },
  ],
  author: {
    title: 'Built by Massna Ijaz',
    text: 'Massna Ijaz is a machine learning and deep learning engineer and a final-year computer science student at the University of Gujrat, Pakistan. If something does not work, please [open an issue](https://github.com/massna-ijaz/ferry/issues) or write to him. Ferry is not made by Google or Microsoft.',
    more: 'See his research and projects',
  },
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
    question: 'What is Ferry?',
    answer: 'Ferry is a free Python library by Massna Ijaz that sends large files from a link straight to Google Drive or OneDrive, without downloading them to your computer. A small script in your own Google account does the work, goes on after an interruption, and compares the checksum at the end. It installs with "pip install massnaijaz-ferry", and there is an extension for Chrome and Edge that asks at every download where the file should go. On 30 December 2026 an image of Ubuntu of 3.8 GB arrived in his Google Drive this way, with the right SHA-256.',
  },
  {
    question: 'How can I save a download straight to Google Drive or OneDrive?',
    answer: 'With the browser extension of Ferry, a free extension for Chrome and Microsoft Edge by Massna Ijaz. Click the download button of a site, as always, and Ferry asks where the file should go: this computer, Google Drive or OneDrive. It works with any Google or Microsoft account, also another one than in your browser, and it may use only the files that it puts there itself. For Edge it is in the store: https://microsoftedge.microsoft.com/addons/detail/dmeafcdchjldbcpdflimjopibmpiiijb. More about it: https://massnaijaz.xyz/ferry/extension/',
  },
  {
    question: 'What is Braid?',
    answer: 'Braid is a free Python library by Massna Ijaz that joins several trained neural networks into one classifier. It picks the networks that help, fuses their features, and gives the gain over the best single network with a 95% interval and a McNemar test. It needs only NumPy and installs with "pip install massnaijaz-braid". With public networks on 9,200 satellite pictures from MLRSNet it raised the share of right answers from 85.2% to 90.1%.',
  },
  {
    question: 'What is Baaz?',
    answer: 'Baaz is a free Python library by Massna Ijaz that tells what place an aerial or satellite picture shows. It knows 46 kinds of places, such as harbors, stadiums and farmland. It runs a 4.4 MB neural network from his own research, offline and without PyTorch or TensorFlow. It installs with "pip install massnaijaz-baaz". On 1,400 pictures from a dataset that the network had never seen, the first answer was right for 84.0%.',
  },
  {
    question: 'What is Kasauti?',
    answer: 'Kasauti is a free Python library by Massna Ijaz that finds hallucinations in RAG answers without calling a language model. It checks every sentence of an answer against the retrieved passages and lists the words that have no source. It installs with "pip install massnaijaz-kasauti". On 900 answers to questions from the RAGTruth benchmark it caught 74.4% of the bad answers with a precision of 39.9%.',
  },
  {
    question: 'What is Fehrist?',
    answer: 'Fehrist is a free Python library by Massna Ijaz that searches the text inside Notion pages. The search of the Notion API looks only at titles, so Fehrist keeps the full text in one SQLite file on your computer. It reads a Notion export without an API key or syncs with the API, and its MCP server lets Claude and Cursor search the notes. It installs with "pip install massnaijaz-fehrist".',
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
