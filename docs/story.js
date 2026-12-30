// Every word anyone says. People are listed from the front of the queue to the back.
// first: what they say on your way up. pass: what they tell the person behind.
// last: what they say once the queue has moved.
export const people = [
  { id: "oldman", who: "A man in a flat cap",
    first: ["I’m behind him.", "He got here first, and he looks like he knows."],
    pass: "There’s a lost dog at the front, called Pickle.",
    last: ["I’m at the front now.", "I think you just sit here and look like you know."] },
  { id: "counter", who: "A woman with a clipboard",
    first: ["I’m only counting the queue.", "I was doing it from over there, but then somebody stood behind me."],
    pass: "Front of queue: one dog, lost, Pickle.",
    last: ["That was twelve people and a dog.", "Now it’s twelve people, and one of them is sitting like a dog."] },
  { id: "suit", who: "A man in a suit",
    first: ["I can’t tell you what it’s for.", "Nobody’s told me."],
    pass: "I can’t say much. It’s about a lost pickle.",
    last: ["I’ve been told what it’s for now.", "Pickles. You didn’t hear it from me."] },
  { id: "astronaut", who: "A child in a space helmet",
    first: ["It’s for the Moon.", "You have to go one at a time."],
    pass: "They’ve lost the pickle.",
    last: ["We moved!", "It was one small step."] },
  { id: "gown", who: "A man in a dressing gown",
    first: ["I only came out to put the bin out."],
    pass: "They’ve lost the pickles.",
    last: ["I’ve just remembered.", "It isn’t even bin day."] },
  { id: "tortoise", who: "A woman holding a tortoise",
    first: ["It’s the vet.", "He’s here about his speed."],
    pass: "There’s no pickles left.",
    last: ["Did you see her go?", "He did. He’s been thinking about it ever since."] },
  { id: "violin", who: "A woman with a violin case",
    first: ["It’s the auditions.", "Everyone else seems very calm about it."],
    pass: "No pickle left. Pass it on.",
    last: ["She was only up there a minute.", "She must have been very good."] },
  { id: "chair", who: "A man who brought a chair",
    first: ["Oh, I don’t want anything.", "I just bring a chair and see who’s about."],
    pass: "Pickle’s all gone.",
    last: ["I had to get up and move the chair.", "I don’t come here to move."] },
  { id: "knitter", who: "A woman knitting",
    first: ["I think it was for the bus.", "This was going to be a hat."],
    pass: "Pickle’s gone.",
    last: ["I’ve decided it’s a jumper.", "For somebody long, with four legs."] },
  { id: "boy", who: "A boy with a balloon",
    first: ["The toilet.", "I really, really hope it’s the toilet."],
    pass: "Pickle’s run out.",
    last: ["I’m fine now.", "Don’t ask."] },
  { id: "owner", who: "A woman with an empty lead",
    first: ["Lost dogs, I hope. I’ve lost mine.", "I told him to wait outside the shop, and when I came out he wasn’t there.", "It’s not like him."] },
  { id: "ladder", who: "A man with a ladder",
    first: ["No idea.", "But they can’t all be wrong."],
    last: ["See?", "I said they couldn’t all be wrong."] },
];

export const you = "There’s a dog here. His tag says Pickle. I think he’s lost.";

export const dog = {
  who: "A dog",
  first: ["(He’s sitting very nicely.)", "(His tag says PICKLE. He’s been told to wait, and he’s waiting.)"],
};

export const owner = {
  hears: ["Run out? Pickle’s RUN OUT?", "He never runs out! I told him to WAIT!"],
  meets: ["Pickle! You waited!", "I came out of the other door, didn’t I."],
};

export const grumble = { id: "chair", says: "There is a queue, you know." };

export const newcomer = {
  id: "newcomer", who: "Somebody new",
  asks: "Excuse me. What’s this queue for?",
  answers: [
    ["A dog. You’ve just missed him.", "Oh, what a shame. I’ll wait for the next one."],
    ["Pickle.", "Oh good. I love pickle."],
    ["I don’t know, but it does move.", "That’s more than the last one did."],
  ],
};

// Things that happen without a word, for anyone who can't see them.
export const sights = {
  runs: "She runs past everybody to the front of the queue.",
  leaves: "Pickle is back on his lead. They walk off together, and everybody moves up one.",
};
