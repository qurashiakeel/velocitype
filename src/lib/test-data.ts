export interface TestContent {
  id: string;
  category: 'Literature' | 'Code' | 'History' | 'Science' | 'Nature';
  title: string;
  text: string;
}

export const TEST_CONTENT: TestContent[] = [
  // LITERATURE
  {
    id: 'lit-1',
    category: 'Literature',
    title: 'A Tale of Two Cities',
    text: 'It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair.',
  },
  {
    id: 'lit-2',
    category: 'Literature',
    title: 'Pride and Prejudice',
    text: 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.',
  },
  {
    id: 'lit-3',
    category: 'Literature',
    title: 'The Art of Literary Exploration',
    text: 'Literature stands as a profound mirror of human experience, reflecting the intricate tapestry of emotions, struggles, and triumphs that define our collective existence. From the epic poems of ancient civilizations to the nuanced narratives of contemporary writers, literary works serve as powerful conduits of cultural memory, philosophical inquiry, and emotional depth. Each page becomes a landscape where imagination intertwines with reality, where characters transcend their fictional boundaries to speak universal truths about love, loss, ambition, and the human condition. Writers are not merely storytellers, but architects of empathy, constructing intricate worlds that invite readers to step beyond their immediate circumstances and explore the vast terrains of human potential.',
  },
  {
    id: 'lit-4',
    category: 'Literature',
    title: 'Narrative Complexity in Modern Fiction',
    text: 'The evolution of narrative structure in contemporary literature represents a fascinating exploration of storytelling techniques that challenge traditional linear progression. Modern authors increasingly experiment with non-traditional frameworks, employing multiple perspectives, fragmented timelines, and metafictional approaches that deconstruct conventional storytelling paradigms. These innovative narrative strategies reflect the complexity of human experience, acknowledging that perception and memory are rarely straightforward or predictable. By disrupting linear chronology and presenting multiple simultaneous viewpoints, writers create immersive experiences that more accurately capture the intricate, layered nature of human consciousness. Such approaches invite readers to become active participants in meaning-making, encouraging a more dynamic and engaged reading experience that transcends passive consumption of narrative.',
  },

  // CODE
  {
    id: 'code-1',
    category: 'Code',
    title: 'Binary Search (JS)',
    text: 'function binarySearch(arr, target) { let left = 0; let right = arr.length - 1; while (left <= right) { const mid = Math.floor((left + right) / 2); if (arr[mid] === target) return mid; if (arr[mid] < target) left = mid + 1; else right = mid - 1; } return -1; }',
  },
  {
    id: 'code-2',
    category: 'Code',
    title: 'Advanced Functional Programming Concepts',
    text: 'Functional programming represents a paradigm that treats computation as the evaluation of mathematical functions, emphasizing immutability, pure functions, and declarative code structures. At its core, functional programming challenges traditional imperative approaches by promoting a more mathematical and predictable method of software design. Advanced techniques like higher-order functions, function composition, and recursive algorithms enable developers to create more robust, modular, and maintainable code. Languages like Haskell, Scala, and functional programming extensions in JavaScript and Python demonstrate the power of this approach. By eliminating side effects and promoting referential transparency, functional programming allows for more predictable software behavior, easier testing, and more elegant solution designs that can dramatically reduce complexity in large-scale software systems.',
  },
  {
    id: 'code-3',
    category: 'Code',
    title: 'Distributed Systems Architecture',
    text: 'Modern software engineering has evolved to embrace distributed systems architectures that fundamentally transform how applications are designed, deployed, and scaled. Microservices, containerization, and cloud-native technologies represent a revolutionary approach to building scalable, resilient software infrastructure. These architectures break down monolithic applications into smaller, independently deployable services that can be developed, scaled, and maintained autonomously. Technologies like Kubernetes, Docker, and cloud platforms such as AWS, Azure, and Google Cloud have become instrumental in implementing these complex distributed systems. The key principles involve designing for failure, implementing robust communication protocols, ensuring horizontal scalability, and creating self-healing systems that can automatically recover from infrastructure failures. This approach allows organizations to build more flexible, responsive, and efficient software ecosystems that can rapidly adapt to changing business requirements and handle unprecedented levels of computational complexity.',
  },
  {
    id: 'code-4',
    category: 'Code',
    title: 'Machine Learning Algorithmic Foundations',
    text: 'Machine learning represents a profound intersection of mathematics, statistics, and computational science, enabling systems to learn and improve from experience without being explicitly programmed. At the heart of machine learning lie sophisticated algorithms that can recognize patterns, make predictions, and derive insights from complex datasets. Supervised learning techniques like neural networks and support vector machines enable precise classification and regression tasks, while unsupervised learning methods such as clustering algorithms help uncover hidden structures within data. Deep learning, a subset of machine learning inspired by the neural networks of the human brain, has revolutionized fields like computer vision, natural language processing, and predictive analytics. These algorithms leverage multi-layered neural networks to progressively extract higher-level features from raw input, allowing for unprecedented levels of pattern recognition and intelligent decision-making across diverse domains ranging from medical diagnostics to autonomous vehicle navigation.',
  },

  // HISTORY
  {
    id: 'hist-1',
    category: 'History',
    title: 'Industrial Revolution',
    text: 'The Industrial Revolution was the transition to new manufacturing processes in Great Britain, continental Europe, and the United States, that occurred during the period from around 1760 to about 1820-1840. This transition included going from hand production methods to machines, new chemical manufacturing and iron production processes.',
  },
  {
    id: 'hist-2',
    category: 'History',
    title: 'The Global Transformation of Civilization',
    text: 'The trajectory of human civilization represents an intricate tapestry of technological, social, and cultural transformations that have fundamentally reshaped human experience across millennia. From the earliest agricultural societies to the complex global networks of the modern era, human civilization has been characterized by continuous innovation, cultural exchange, and adaptive resilience. The development of writing systems marked a critical turning point, enabling the preservation and transmission of knowledge across generations, creating the foundation for complex social organizations, philosophical inquiry, and technological advancement. Civilizations emerged not in isolation, but through intricate networks of trade, cultural exchange, and intellectual cross-pollination that transcended geographical boundaries. The Silk Road, for instance, was not merely a trade route but a conduit of ideas, technologies, and cultural practices that connected diverse societies from China to the Mediterranean, facilitating unprecedented levels of human interaction and mutual understanding.',
  },
  {
    id: 'hist-3',
    category: 'History',
    title: 'Technological Revolution and Social Transformation',
    text: 'The intersection of technological innovation and social change represents a critical narrative in understanding human progress. Technological revolutions have consistently reshaped social structures, economic systems, and cultural paradigms, creating profound and often unpredictable transformations in human experience. The printing press, for example, democratized knowledge by making information accessible beyond elite circles, catalyzing the Renaissance, the Reformation, and eventually the Enlightenment. Similarly, the digital revolution of the late 20th and early 21st centuries has fundamentally restructured communication, economic production, and social interactions. These technological shifts are never merely technical developments but complex social processes that involve negotiating power, reimagining human capabilities, and challenging existing social hierarchies. The emergence of global communication networks, artificial intelligence, and decentralized technologies suggests we are in the midst of another fundamental transformation that will likely redefine concepts of work, identity, governance, and human potential in ways we are only beginning to comprehend.',
  },
  {
    id: 'hist-4',
    category: 'History',
    title: 'Globalization and Cultural Interconnectedness',
    text: 'The phenomenon of globalization represents a complex, multidimensional process of increasing interconnectedness that transcends traditional boundaries of nation-states, cultures, and economic systems. Unlike previous historical periods characterized by limited interactions, contemporary globalization represents an unprecedented level of human integration facilitated by advanced communication technologies, economic interdependence, and cultural exchange. This process is not a unidirectional force of Western cultural hegemony, but a complex, multilateral dialogue where diverse cultural traditions interact, negotiate, and transform each other. Economic globalization has created intricate supply chains that connect production processes across continents, while digital technologies enable instantaneous communication and knowledge sharing that challenge traditional geographic and cultural limitations. However, this process is not without tension, as local cultures simultaneously resist and adapt to global influences, creating hybrid cultural forms that reflect the dynamic nature of human social organization.',
  },

  // SCIENCE
  {
    id: 'sci-1',
    category: 'Science',
    title: 'Photosynthesis',
    text: "Photosynthesis is a process used by plants and other organisms to convert light energy into chemical energy that, through cellular respiration, can later be released to fuel the organism's activities. This chemical energy is stored in carbohydrate molecules, such as sugars and starches, which are synthesized from carbon dioxide and water.",
  },
  {
    id: 'sci-2',
    category: 'Science',
    title: 'The Frontiers of Scientific Understanding',
    text: "Scientific exploration represents humanity's most profound endeavor to comprehend the fundamental mechanisms governing the universe, pushing the boundaries of knowledge through rigorous empirical investigation and theoretical innovation. Modern scientific research transcends traditional disciplinary boundaries, creating intricate interdisciplinary networks that challenge our understanding of reality at multiple scales. From the quantum realm to cosmic structures, scientists are unraveling increasingly complex models that reveal the interconnected nature of physical, biological, and computational systems. The emergence of advanced technologies like quantum computing, artificial intelligence, and sophisticated measurement instruments has dramatically expanded our capacity to observe, analyze, and model previously incomprehensible phenomena. Quantum mechanics, for instance, has revolutionized our understanding of matter and energy, demonstrating that fundamental physical reality operates through probabilistic principles that defy classical intuitions. Researchers are now exploring quantum entanglement, quantum computing, and quantum biology, revealing potential connections between quantum phenomena and biological processes that could fundamentally transform our understanding of consciousness, information processing, and the nature of reality itself.",
  },
  {
    id: 'sci-3',
    category: 'Science',
    title: 'Complexity and Emergent Systems',
    text: 'Contemporary scientific paradigms are increasingly focused on understanding complex, adaptive systems that demonstrate emergent behaviors transcending traditional reductionist approaches. Complex systems theory explores how intricate networks of interconnected components generate sophisticated, often unpredictable behaviors that cannot be explained by examining individual elements in isolation. This approach has profound implications across multiple scientific domains, from ecological networks and neural systems to global climate patterns and social dynamics. Complexity science reveals that seemingly chaotic systems often contain underlying organizational principles, self-organizing mechanisms that generate order from apparent randomness. Researchers are developing advanced computational models and mathematical frameworks to simulate and understand these complex interactions, revealing how local interactions between components can generate global, system-level phenomena. The study of complex adaptive systems provides insights into evolution, emergence, and the fundamental principles governing adaptive and self-organizing systems across biological, technological, and social domains.',
  },
  {
    id: 'sci-4',
    category: 'Science',
    title: 'Biotechnology and Genetic Frontiers',
    text: 'Biotechnology represents a revolutionary scientific domain that bridges molecular biology, genetic engineering, and advanced computational technologies to reshape our understanding of life itself. CRISPR gene-editing technologies have dramatically expanded human capabilities to precisely manipulate genetic structures, offering unprecedented potential for treating genetic disorders, enhancing agricultural resilience, and understanding complex biological mechanisms. Beyond medical applications, biotechnological research is exploring synthetic biology, where researchers can design and construct new biological parts, devices, and systems with programmable functionalities. These advances challenge traditional boundaries between natural and artificial systems, suggesting a future where biological entities can be designed with specific computational and functional characteristics. Emerging fields like epigenetics are revealing the complex interactions between genetic code and environmental influences, demonstrating that genetic expression is a dynamic, context-dependent process far more nuanced than previous linear models of inheritance and genetic determinism.',
  },

  // NATURE
  {
    id: 'nat-1',
    category: 'Nature',
    title: 'The Amazon Rainforest',
    text: "The Amazon rainforest, covering much of northwestern Brazil and extending into Colombia, Peru and other South American countries, is the world's largest tropical rainforest, famed for its biodiversity. It's crisscrossed by thousands of rivers, including the powerful Amazon.",
  },
  {
    id: 'nat-2',
    category: 'Nature',
    title: 'Coral Reefs',
    text: 'Coral reefs are diverse underwater ecosystems held together by calcium carbonate structures secreted by corals. Coral reefs are built by colonies of tiny animals found in marine water that contain few nutrients. Most coral reefs are built from stony corals, which in turn consist of polyps that cluster in groups.',
  },
  {
    id: 'nat-3',
    category: 'Nature',
    title: 'Global Ecosystem Dynamics',
    text: "The intricate web of global ecosystems represents a complex, interconnected system of life that sustains planetary biodiversity and ecological balance. From the microscopic interactions of soil microorganisms to the vast migratory patterns of global wildlife, nature operates through sophisticated networks of interdependence that challenge human understanding. Ecosystem dynamics reveal a profound level of complexity where each organism plays a critical role in maintaining delicate environmental equilibriums. The concept of biodiversity extends far beyond simple species counting, encompassing the intricate relationships, energy flows, and adaptive mechanisms that enable life to persist and evolve across diverse environmental conditions. Climate change and human intervention have dramatically accelerated ecological transformations, creating unprecedented challenges for ecosystem resilience. Scientists are increasingly recognizing that ecosystems are not static systems but dynamic, adaptive networks capable of remarkable transformations and self-regulation. The Amazon rainforest, for instance, functions as a massive carbon sink and global climate regulator, generating approximately 20% of the world's oxygen and playing a crucial role in global atmospheric circulation. Its complex ecosystem involves millions of plant and animal species interconnected through sophisticated food webs, nutrient cycles, and symbiotic relationships that have evolved over millions of years.",
  },
  {
    id: 'nat-4',
    category: 'Nature',
    title: 'Climate Change and Ecological Transformation',
    text: "The contemporary ecological landscape is undergoing unprecedented transformations driven by anthropogenic climate change, revealing the profound vulnerability and remarkable adaptability of natural systems. Global warming is triggering cascading environmental changes that reshape entire ecological zones, migration patterns, and species interactions. Arctic regions are experiencing rapid transformations, with sea ice diminishing at unprecedented rates, fundamentally altering marine ecosystems and global climate regulation mechanisms. These changes are not merely environmental phenomena but complex systemic disruptions that challenge traditional ecological models. Researchers are documenting remarkable adaptive responses from various species, demonstrating nature's inherent resilience and capacity for evolutionary adaptation. Some organisms are shifting geographic ranges, altering reproductive cycles, and developing novel survival strategies in response to changing environmental conditions. The intersection of technological monitoring and ecological research has enabled unprecedented insights into these transformative processes, utilizing satellite imaging, genetic sequencing, and advanced computational modeling to track and predict ecological shifts with increasing precision.",
  },
];

export const CATEGORIES = [
  'Literature',
  'Code',
  'History',
  'Science',
  'Nature',
] as const;
