const CHAPTERS = [
  "I. A letter from London",
  "II. The empty chair",
  "III. Two letters from Naseby",
  "IV. News from Whitehall"
];

const STORY = [
  [
    "In November 1640, when Eleanor Ashford was fifteen, a rider brought the news that King Charles had called Parliament. Her father read the letter twice, then spread it on the oak table between the candle and the bread. Eleanor had never seen a piece of paper make a room go so quiet.",
    "“Eleven years,” Father said. “Eleven years without a Parliament. Now he needs money, and at last he must listen.”",
    "Her older brother Thomas leaned against the window. “Father, he is the king. The country cannot wait for a debate every time a decision must be made.”",
    "Father took a tax receipt from a drawer. To him, collecting ship money from inland counties in peacetime was an <b>arbitrary</b> use of royal power. If Charles could decide for himself where his power ended, Father asked, what protection did anyone have?",
    "Their family belonged to the <b>gentry</b>. They owned land and lived on rents, but they held no title of nobility. Father knew neighbors who agreed with him and others who would back the king in anything. Until that evening, Eleanor had thought of those neighbors mostly as people who came to supper.",
    "She reached for the letter. “What can Parliament do with a meeting that it couldn’t do with a petition?”",
    "“It can try to <b>legislate</b>,” Father said. “An Act could set a limit that survives a change of mood.”",
    "Thomas took his coat from a peg. By the time Eleanor thought of asking what he would put in such a law, the door had shut."
  ],
  [
    "By the autumn of 1642, Thomas’s chair at supper was empty. That January, Charles had gone to the House of Commons to arrest five members, but they had already left. Then the king and Parliament issued competing orders over who should command the county forces. Men Eleanor had known all her life chose sides. In August the king raised his standard at Nottingham, and the <b>hostilities</b> Father had hoped to avoid began.",
    "One cold evening Thomas came for his riding gloves. He found Eleanor at the oak table, checking the household accounts. She shut the book over her finger to save her place.",
    "“You’re going to join the king, then?”",
    "“He gave an officer his <b>mandate</b> to raise men here. I’ve told him I’ll go.”",
    "“And if another official comes with an order from Parliament?”",
    "“One is a king,” said Thomas. “The other speaks for a <b>faction</b> that thinks it speaks for all England.”",
    "Father came in carrying a sack of flour. He looked at the gloves in Thomas’s hand and set the sack on the floor. “When men are afraid, they’ll let a ruler do almost anything,” he said. “That is how <b>tyranny</b> begins.”",
    "Thomas turned to Eleanor as if he expected her to choose which of them had spoken more wisely. She pushed the gloves toward him. “Write to me,” she said. “Whatever coat you wear.”"
  ],
  [
    "In the summer of 1645, two letters arrived a week apart. The first said Parliament’s New Model Army had defeated the king’s forces at Naseby. Father spread it beside the old tax receipt. Parliament had used one army to <b>consolidate</b> forces that had once answered to several regional commands, he explained. For months Father had believed a decisive victory might bring the two sides to terms.",
    "The second letter was from Thomas. He said he was well enough to write if he held the paper still with his other hand. A neighbor’s son, a boy who used to bring apples to the kitchen, had died. In the same letter Thomas wrote that Parliament intended to <b>usurp</b> the king’s authority. He had never used such words at home.",
    "Eleanor carried both letters to Father. “Do you think the war will <b>radicalize</b> everyone?” She pointed to the line about the boy. “Thomas used to argue about taxes. Now I don’t think he can bear to imagine shaking hands with anybody who helped collect them.”",
    "“Neither can some of the men who collected them,” Father said. He folded Thomas’s letter with surprising care.",
    "Eleanor tried to be <b>pragmatic</b>. If the neighbors couldn’t agree about the king, they might still agree on who needed food. She asked Father to send flour to the boy’s mother. Then she asked if they could send some to the family of a Parliament man who had died, too.",
    "Father went to the store room and fetched two sacks."
  ],
  [
    "In January 1649, Eleanor and Father were in London with relatives. The fighting had flared again the previous year. Now soldiers had barred many members of Parliament from taking their seats, and the remaining Commons had set up a court to try Charles. Thomas came to the house on the evening Eleanor first heard of the trial.",
    "“You wanted a Parliament that could stand up to a king,” Thomas said to Father. “Does it count if soldiers get to choose who sits in it?”",
    "Father took a while to answer. “I would call that <b>authoritarian</b> in a king,” he said at last. “I won’t call it something kinder because it suits my side.”",
    "News from Westminster Hall said Charles had refused to plead because he disputed the court’s right to try him. Some people thought the charges would <b>vindicate</b> Parliament’s decision to put a king on trial. Others feared that a government strong enough to try him could also <b>proscribe</b> public expressions of loyalty to the Crown.",
    "On 30 January, Charles was executed outside the Banqueting House at Whitehall. Eleanor stayed indoors. When a neighbor came to tell them what had happened, Thomas set his cup down so hard that water ran across the table. Father fetched a cloth. Neither man spoke.",
    "Eleanor had once imagined that a victory could <b>reconcile</b> them. Now she could scarcely imagine what either man could say that the other would want to hear. She took out the letter about Naseby, the one about the boy with the apples, and asked Thomas if he would tell Father what the boy had been like at camp.",
    "Thomas did. Father listened. By the time they finished talking about the boy, the candle had nearly gone out."
  ]
];

const QUESTIONS = [
  { id: "arbitrary", sentence: "The officer’s ____ fines depended on his mood, even when two people had broken the same rule." },
  { id: "faction", sentence: "A small, organized ____ within the council met secretly to oppose the rest of its members." },
  { id: "hostilities", sentence: "After months of negotiation, ____ began when the two armies opened fire." },
  { id: "mandate", sentence: "The captain showed the king’s written ____, an official order to call the men to service." },
  { id: "proscribe", sentence: "The council voted to ____ the practice, making it illegal throughout the town." },
  { id: "gentry", sentence: "Families who owned country estates but held no noble titles belonged to the ____." },
  { id: "consolidate", sentence: "The commanders planned to ____ three separate units into a single army." },
  { id: "authoritarian", sentence: "The new ruler took an ____ approach, demanding strict obedience and allowing people little freedom." },
  { id: "pragmatic", sentence: "With no cart available, the ____ Eleanor borrowed two wheelbarrows to deliver the flour that day." },
  { id: "reconcile", sentence: "A long conversation helped ____ the two brothers, who shook hands after years of quarreling." },
  { id: "radicalize", sentence: "The violence began to ____ members who had once sought compromise, pushing them toward extreme positions." },
  { id: "legislate", sentence: "Instead of relying on voluntary promises, the elected assembly decided to ____ and enacted a new law." },
  { id: "tyranny", sentence: "The ruler’s cruel use of power, including punishing whole families for one person’s actions, was an example of ____." },
  { id: "vindicate", sentence: "Two witnesses came forward to ____ the messenger by proving that she had been blamed unfairly." },
  { id: "usurp", sentence: "The general tried to ____ the ruler’s authority by seizing the throne without a legal claim." }
];
